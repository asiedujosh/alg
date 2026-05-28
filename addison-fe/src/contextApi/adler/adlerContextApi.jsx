import { createContext, useState } from "react"
import { toast } from "react-toastify"
import { getAdlerQuote, bookAdlerJob } from "./adler"

export const AdlerApiData = createContext()

/**
 * Manages the three-step booking state machine:
 *
 *   "form"  ──fetchQuote()──►  "quote"  ──proceedToPayment()──►  "payment"
 *                                                                      │
 *                                                          confirmBooking(ref)
 *                                                                      │
 *                                                                 "confirmed"
 *
 * The quoteToken returned by the backend quote endpoint is cached here
 * and forwarded transparently to the booking endpoint — the client never
 * constructs or modifies the price, it only holds the opaque token.
 *
 * Expected jobDetails shape for fetchQuote:
 * {
 *   accountNumber, pin, callerName, passengerCount,
 *   numberOfRegularBags?, numberOfLargeBags?, serviceCode?,
 *   pickup:  { address, lat, lng },
 *   dropoff: { address, lat, lng }
 * }
 */
const AdlerApiDataProvider = ({ children }) => {
  const [quoteData, setQuoteData]     = useState(null)   // { fare, distance, journeyTime, pickupDelay }
  const [quoteToken, setQuoteToken]   = useState(null)   // opaque server token — never shown to user
  const [bookingData, setBookingData] = useState(null)   // { status, bookingNumber, grossPrice, currency }
  const [adlerLoading, setAdlerLoading] = useState(false)
  const [bookingStep, setBookingStep] = useState("form") // "form"|"quote"|"payment"|"confirmed"
  const [pendingJob, setPendingJob]   = useState(null)   // preserved for the book request

  /**
   * Step 1 — request a fare quote from the backend.
   * On success: stores quote data + quoteToken, advances to "quote" step.
   */
  const fetchQuote = async (jobDetails) => {
    setAdlerLoading(true)
    try {
      const data = await getAdlerQuote(jobDetails)
      if (!data || data.status !== "success") {
        toast.error("Unable to get a quote. Please try again.")
        return null
      }
      setQuoteData(data)
      setQuoteToken(data.quoteToken)
      setPendingJob(jobDetails)
      setBookingStep("quote")
      return data
    } finally {
      setAdlerLoading(false)
    }
  }

  /**
   * Step 2 — advance from quote review to payment step.
   * Call this when the user clicks "Proceed to Payment".
   */
  const proceedToPayment = () => setBookingStep("payment")

  /**
   * Step 3 — called from the Paystack onSuccess callback.
   * paystackReference: the `.reference` string from the Paystack response object.
   *
   * Sends { ...pendingJob, paystackReference, quoteToken } to POST /api/bookings.
   * The backend verifies the payment and sends BookJobRequest to Adler.
   */
  const confirmBooking = async (paystackReference) => {
    if (!quoteToken) {
      toast.error("Session expired. Please get a new quote.")
      setBookingStep("form")
      return null
    }

    setAdlerLoading(true)
    try {
      const data = await bookAdlerJob({
        ...pendingJob,
        paystackReference,
        quoteToken,
      })

      if (!data || data.status !== "success") {
        toast.error("Booking failed after payment. Please contact support.")
        return null
      }

      setBookingData(data)
      setBookingStep("confirmed")
      toast.success(`Booking confirmed! Your booking number is ${data.bookingNumber}`)
      return data
    } finally {
      setAdlerLoading(false)
    }
  }

  const resetBooking = () => {
    setQuoteData(null)
    setQuoteToken(null)
    setBookingData(null)
    setPendingJob(null)
    setBookingStep("form")
  }

  return (
    <AdlerApiData.Provider
      value={{
        quoteData,
        bookingData,
        adlerLoading,
        bookingStep,
        fetchQuote,
        proceedToPayment,
        confirmBooking,
        resetBooking,
      }}
    >
      {children}
    </AdlerApiData.Provider>
  )
}

export default AdlerApiDataProvider
