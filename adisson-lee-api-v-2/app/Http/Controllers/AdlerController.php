<?php

namespace App\Http\Controllers;

use DOMDocument;
use DOMXPath;
use Exception;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;

class AdlerController extends Controller
{
    private const SOAP_NS     = 'http://www.haulmont.com/sherlock/adler';
    private const SOAP_ENV_NS = 'http://www.w3.org/2003/05/soap-envelope';

    // Cache keys / TTLs
    private const SESSION_KEY = 'adler_session_id';
    private const SESSION_TTL = 1680; // 28 min — buffer before the 30-min server-side expiry
    private const QUOTE_TTL   = 900;  // 15 min — quote token validity window

    // =========================================================================
    // Transport layer
    // =========================================================================

    private function envelope(string $body): string
    {
        return <<<XML
        <soap:Envelope xmlns:soap="http://www.w3.org/2003/05/soap-envelope">
          <soap:Header/>
          <soap:Body>{$body}</soap:Body>
        </soap:Envelope>
        XML;
    }

    /**
     * Send a SOAP envelope to Adler and return a query-ready DOMXPath.
     * Returns false on any HTTP or XML parse failure.
     */
    private function callAdler(string $envelope): DOMXPath|false
    {
        $endpoint = config('services.adler.endpoint');

        if (empty($endpoint)) {
            Log::error('Adler endpoint not configured — set ADLER_SOAP_ENDPOINT in .env');
            return false;
        }

        try {
            $response = Http::withHeaders(['Content-Type' => 'application/soap+xml; charset=utf-8'])
                ->withBody($envelope, 'application/soap+xml')
                ->post($endpoint);
        } catch (Exception $e) {
            Log::error('Adler HTTP transport error', ['message' => $e->getMessage()]);
            return false;
        }

        if (! $response->successful()) {
            Log::error('Adler non-2xx response', ['status' => $response->status()]);
            return false;
        }

        $dom = new DOMDocument();
        libxml_use_internal_errors(true);
        if (! $dom->loadXML($response->body())) {
            Log::error('Adler returned unparseable XML');
            return false;
        }
        libxml_use_internal_errors(false);

        $xpath = new DOMXPath($dom);
        $xpath->registerNamespace('soap', self::SOAP_ENV_NS);
        $xpath->registerNamespace('adler', self::SOAP_NS);

        return $xpath;
    }

    /** Null-safe shorthand for a single-node XPath text extract. */
    private function text(DOMXPath $xpath, string $query, ?\DOMNode $ctx = null): ?string
    {
        return $ctx
            ? $xpath->query($query, $ctx)->item(0)?->textContent
            : $xpath->query($query)->item(0)?->textContent;
    }

    // =========================================================================
    // Session management — sessionId is NEVER returned to the client
    // =========================================================================

    private function login(): string|false
    {
        $ns       = self::SOAP_NS;
        $login    = config('services.adler.login');
        $password = config('services.adler.password');

        $body  = "<LoginRequest xmlns=\"{$ns}\"><login>{$login}</login><password>{$password}</password></LoginRequest>";
        $xpath = $this->callAdler($this->envelope($body));

        if (! $xpath) return false;

        $code = $this->text($xpath, '//adler:LoginResponse/adler:responseCode');

        if ($code !== 'OK') {
            Log::error('Adler login failed', ['responseCode' => $code]);
            return false;
        }

        $sessionId = $this->text($xpath, '//adler:LoginResponse/adler:sessionId');
        Cache::put(self::SESSION_KEY, $sessionId, self::SESSION_TTL);

        return $sessionId;
    }

    /** Return the cached session or authenticate fresh. Never exposes the token externally. */
    private function getSession(): string|false
    {
        return Cache::get(self::SESSION_KEY) ?: $this->login();
    }

    // =========================================================================
    // Shared XML / validation helpers
    // =========================================================================

    private function esc(mixed $value): string
    {
        return htmlspecialchars((string) $value, ENT_XML1, 'UTF-8');
    }

    /**
     * Build the shared <job>…</job> XML block used by both QuotationRequest
     * and BookJobRequest. sessionId and requestId are added by each caller
     * at the envelope level, not here.
     */
    private function buildJobXml(array $d): string
    {
        $accountNumber = $this->esc($d['accountNumber'] ?? '');
        $pin           = $this->esc($d['pin'] ?? '');
        $callerName    = $this->esc($d['callerName'] ?? '');
        $passengers    = (int) ($d['passengerCount'] ?? 1);
        $regularBags   = (int) ($d['numberOfRegularBags'] ?? 0);
        $largeBags     = (int) ($d['numberOfLargeBags'] ?? 0);
        $serviceCode   = $this->esc($d['serviceCode'] ?? 'S');
        $actorName     = $this->esc($d['actorName']  ?? '');
        $actorPhone    = $this->esc($d['actorPhone']  ?? '');
        $actorEmail    = $this->esc($d['actorEmail']  ?? '');
        $pickupAddr    = $this->esc($d['pickup']['address']);
        $pickupLat     = (float) $d['pickup']['lat'];
        $pickupLng     = (float) $d['pickup']['lng'];
        $dropAddr      = $this->esc($d['dropoff']['address']);
        $dropLat       = (float) $d['dropoff']['lat'];
        $dropLng       = (float) $d['dropoff']['lng'];

        // Include <actors> only when at least one actor field is supplied
        $actorsXml = ($actorName || $actorPhone || $actorEmail)
            ? "<actors><name>{$actorName}</name><telephone>{$actorPhone}</telephone><email>{$actorEmail}</email><type>CONTACT</type></actors>"
            : '';

        return <<<XML
        <job>
          <accountNumber>{$accountNumber}</accountNumber>
          <pin>{$pin}</pin>
          <caller><name>{$callerName}</name></caller>
          <asap>true</asap>
          <serviceCode>{$serviceCode}</serviceCode>
          <paymentType>CASH</paymentType>
          <routeInfo>
            <destinationUnknown>false</destinationUnknown>
            <waitAndReturn>false</waitAndReturn>
            <asDirected>false</asDirected>
          </routeInfo>
          <numberOfPassengers>{$passengers}</numberOfPassengers>
          <numberOfRegularBags>{$regularBags}</numberOfRegularBags>
          <numberOfLargeBags>{$largeBags}</numberOfLargeBags>
          {$actorsXml}
          <stops>
            <operationType>PICKUP</operationType>
            <address>
              <formattedAddress>{$pickupAddr}</formattedAddress>
              <latitude>{$pickupLat}</latitude>
              <longitude>{$pickupLng}</longitude>
            </address>
          </stops>
          <stops>
            <operationType>DROP</operationType>
            <address>
              <formattedAddress>{$dropAddr}</formattedAddress>
              <latitude>{$dropLat}</latitude>
              <longitude>{$dropLng}</longitude>
            </address>
          </stops>
        </job>
        XML;
    }

    /**
     * Validation rules shared by the quote and book endpoints.
     *
     * Expected JSON shape from the frontend:
     * {
     *   "accountNumber":       "150",
     *   "pin":                 "1001",
     *   "callerName":          "John",
     *   "passengerCount":      2,
     *   "numberOfRegularBags": 2,              // optional
     *   "numberOfLargeBags":   1,              // optional
     *   "serviceCode":         "S",            // optional, default "S"
     *   "actorName":           "Alex",         // optional passenger/contact
     *   "actorPhone":          "+79271234567", // optional
     *   "actorEmail":          "alex@co.com",  // optional
     *   "pickup":  { "address": "...", "lat": 48.906406, "lng": 2.363027 },
     *   "dropoff": { "address": "...", "lat": 49.007859, "lng": 2.548196 }
     * }
     */
    private function jobRules(): array
    {
        return [
            'accountNumber'       => 'nullable|string|max:50',
            'pin'                 => 'nullable|string|max:20',
            'callerName'          => 'required|string|max:255',
            'passengerCount'      => 'nullable|integer|min:1|max:20',
            'numberOfRegularBags' => 'nullable|integer|min:0|max:20',
            'numberOfLargeBags'   => 'nullable|integer|min:0|max:20',
            'serviceCode'         => 'nullable|string|max:10',
            'actorName'           => 'nullable|string|max:255',
            'actorPhone'          => 'nullable|string|max:30',
            'actorEmail'          => 'nullable|email|max:255',
            'pickup'              => 'required|array',
            'pickup.address'      => 'required|string',
            'pickup.lat'          => 'required|numeric',
            'pickup.lng'          => 'required|numeric',
            'dropoff'             => 'required|array',
            'dropoff.address'     => 'required|string',
            'dropoff.lat'         => 'required|numeric',
            'dropoff.lng'         => 'required|numeric',
        ];
    }

    // =========================================================================
    // GET QUOTE  —  POST /api/adler/quote
    // =========================================================================

    /**
     * Accept a clean JSON job payload, proxy a QuotationRequest to Adler,
     * and return a clean JSON fare summary plus a short-lived quoteToken.
     *
     * The quoteToken is an opaque reference to the server-cached authoritative
     * price. The client must send it back with the booking request so the
     * backend can reconstruct grossPrice/currency without trusting client input.
     */
    public function getQuote(Request $request): JsonResponse
    {
        $data = $request->validate($this->jobRules());
        return $this->attemptQuote($data);
    }

    private function attemptQuote(array $data, bool $retried = false): JsonResponse
    {
        $sessionId = $this->getSession();
        if (! $sessionId) {
            return response()->json(['message' => 'Unable to connect to booking service'], 503);
        }

        $ns   = self::SOAP_NS;
        $job  = $this->buildJobXml($data);
        $body = "<QuotationRequest xmlns=\"{$ns}\"><sessionId>{$sessionId}</sessionId>{$job}</QuotationRequest>";

        $xpath = $this->callAdler($this->envelope($body));
        if (! $xpath) {
            return response()->json(['message' => 'Quotation service unavailable'], 503);
        }

        $code = $this->text($xpath, '//adler:QuotationResponse/adler:responseCode');

        // Interceptor: session expired — re-auth once and retry transparently
        if ($code === 'SESSION_EXPIRED' && ! $retried) {
            Cache::forget(self::SESSION_KEY);
            return $this->attemptQuote($data, true);
        }

        if ($code !== 'OK') {
            return response()->json(['message' => 'Unable to retrieve quote', 'code' => $code], 400);
        }

        // Always read from <fare>, never the deprecated <price> block
        $fareTotal    = (float) $this->text($xpath, '//adler:QuotationResponse/adler:fare/adler:total');
        $fareBase     = (float) $this->text($xpath, '//adler:QuotationResponse/adler:fare/adler:base');
        $fareCurrency =         $this->text($xpath, '//adler:QuotationResponse/adler:fare/adler:currency');
        $distance     = (float) $this->text($xpath, '//adler:QuotationResponse/adler:distance');
        $journeyTime  = (int)   $this->text($xpath, '//adler:QuotationResponse/adler:journeyTime');
        $pickupDelay  = (int)   $this->text($xpath, '//adler:QuotationResponse/adler:pickupStatistics/adler:delay');

        $taxes    = [];
        $taxNodes = $xpath->query('//adler:QuotationResponse/adler:fare/adler:commonTaxes');
        foreach ($taxNodes as $taxNode) {
            $taxes[] = [
                'code'   => $this->text($xpath, 'adler:code', $taxNode),
                'name'   => $this->text($xpath, 'adler:name', $taxNode),
                'amount' => (float) $this->text($xpath, 'adler:amount', $taxNode),
            ];
        }

        // Cache the authoritative fare server-side and give the client an opaque token.
        // The token is validated and consumed by the booking endpoint.
        $quoteToken = (string) Str::uuid();
        Cache::put("adler_quote_{$quoteToken}", [
            'grossPrice' => $fareTotal,
            'currency'   => $fareCurrency,
        ], self::QUOTE_TTL);

        return response()->json([
            'status'      => 'success',
            'quoteToken'  => $quoteToken,
            'fare'        => [
                'base'     => $fareBase,
                'total'    => $fareTotal,
                'currency' => $fareCurrency,
                'taxes'    => $taxes,
            ],
            'distance'    => $distance,
            'journeyTime' => $journeyTime,
            'pickupDelay' => $pickupDelay,
        ]);
    }

    // =========================================================================
    // BOOK JOB  —  POST /api/bookings
    // =========================================================================

    /**
     * 1. Verify the Paystack payment reference server-side.
     * 2. Retrieve the server-cached authoritative fare via quoteToken.
     * 3. Build and send BookJobRequest to Adler.
     * 4. Return a clean JSON confirmation — bookingNumber, grossPrice, currency.
     *
     * Additional required fields (on top of jobRules):
     *   paystackReference  (string) — returned by react-paystack onSuccess
     *   quoteToken         (string) — returned by POST /api/adler/quote
     */
    public function bookJob(Request $request): JsonResponse
    {
        $data = $request->validate(array_merge($this->jobRules(), [
            'paystackReference' => 'required|string',
            'quoteToken'        => 'required|string|uuid',
        ]));

        // Step 1 — verify payment with Paystack before touching Adler
        $paystackRef = $data['paystackReference'];
        $verify      = Http::withHeaders([
            'Authorization' => 'Bearer ' . config('services.paystack.secret_key'),
        ])->get("https://api.paystack.co/transaction/verify/{$paystackRef}");

        if (! $verify->successful() || $verify->json('data.status') !== 'success') {
            Log::warning('Paystack verification failed', ['reference' => $paystackRef]);
            return response()->json(['message' => 'Payment verification failed'], 400);
        }

        // Step 2 — validate that the quote token is still live (prevents booking without a quote)
        if (! Cache::has("adler_quote_{$data['quoteToken']}")) {
            return response()->json([
                'message' => 'Quote has expired. Please request a new quote.',
            ], 410);
        }

        // Step 3 — send BookJobRequest to Adler
        return $this->attemptBook($data);
    }

    private function attemptBook(array $data, bool $retried = false): JsonResponse
    {
        $sessionId = $this->getSession();
        if (! $sessionId) {
            return response()->json(['message' => 'Unable to connect to booking service'], 503);
        }

        $ns        = self::SOAP_NS;
        $requestId = (string) Str::uuid(); // backend-generated idempotency key
        $job       = $this->buildJobXml($data);

        // <requestId> sits outside <job> per the Adler BookJobRequest spec
        $body = <<<XML
        <BookJobRequest xmlns="{$ns}">
          <sessionId>{$sessionId}</sessionId>
          {$job}
          <requestId>{$requestId}</requestId>
        </BookJobRequest>
        XML;

        $xpath = $this->callAdler($this->envelope($body));
        if (! $xpath) {
            return response()->json(['message' => 'Booking service unavailable'], 503);
        }

        $code = $this->text($xpath, '//adler:BookJobResponse/adler:responseCode');

        // Interceptor: session expired — re-auth once and retry transparently
        if ($code === 'SESSION_EXPIRED' && ! $retried) {
            Cache::forget(self::SESSION_KEY);
            return $this->attemptBook($data, true);
        }

        if ($code !== 'OK') {
            Log::error('Adler BookJobRequest failed', [
                'responseCode' => $code,
                'paystackRef'  => $data['paystackReference'],
                'requestId'    => $requestId,
            ]);
            return response()->json(['message' => 'Booking failed', 'code' => $code], 400);
        }

        // Parse confirmed booking details from BookJobResponse
        // <senderJobInfo> carries the human-readable job number and internal UUID
        $jobNumber  = $this->text($xpath, '//adler:BookJobResponse/adler:senderJobInfo/adler:jobNumber');
        $jobId      = $this->text($xpath, '//adler:BookJobResponse/adler:senderJobInfo/adler:jobId');
        // <price> in BookJobResponse is the confirmed fare (not deprecated here — it is the only block)
        $grossPrice = (float) $this->text($xpath, '//adler:BookJobResponse/adler:price/adler:gross');
        $currency   =         $this->text($xpath, '//adler:BookJobResponse/adler:price/adler:currencyCode');

        // Consume the quote token — prevents the same quote being booked twice
        Cache::forget("adler_quote_{$data['quoteToken']}");

        Log::info('Adler job booked', [
            'jobNumber'  => $jobNumber,
            'jobId'      => $jobId,
            'paystackRef' => $data['paystackReference'],
            'requestId'  => $requestId,
        ]);

        return response()->json([
            'status'        => 'success',
            'bookingNumber' => $jobNumber,
            'jobId'         => $jobId,
            'grossPrice'    => $grossPrice,
            'currency'      => $currency,
        ]);
    }
}
