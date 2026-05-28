<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Log; // Don't forget this import
use App\Mail\SupportEmail;
use Exception;

class SupportController extends Controller
{
    public function sendEmail(Request $request)
    {
        // $request->validate([
        //     'email' => 'required|email',
        //     'heading' => 'required|string',
        //     'message' => 'required|string',
        // ]);

        $details = [
            'email' => $request->email,
            'heading' => $request->heading,
            'message' => $request->message
        ];

        try {
            // Send the email
            Mail::to('support@algtransportandlogistics.com')->send(new SupportEmail($details));

            // Log Success
            Log::info('Support Email Sent Successfully', [
                'recipient' => 'support@algtransportandlogistics.com',
                'from' => $request->email,
                'subject' => $request->heading
            ]);

            return response()->json(['message' => 'Email sent successfully!'], 200);

        } catch (Exception $e) {
            // Log Failure with the actual error message
            Log::error('Support Email Failed to Send', [
                'error' => $e->getMessage(),
                'details' => $details
            ]);

            return response()->json([
                'message' => 'Failed to send email. Please try again later.',
                'error' => $e->getMessage() // Optional: Remove this in production for security
            ], 500);
        }
    }
}