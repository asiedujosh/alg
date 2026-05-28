import axios from "../../utils/axios.config"
import { SUCCESS_STATUS } from "../../constants/constant"

/**
 * POST /api/adler/quote
 *
 * jobDetails shape:
 * {
 *   accountNumber, pin, callerName, passengerCount,
 *   numberOfRegularBags?, numberOfLargeBags?, serviceCode?,
 *   pickup:  { address, lat, lng },
 *   dropoff: { address, lat, lng }
 * }
 *
 * Returns: { status, quoteToken, fare: { base, total, currency, taxes[] },
 *            distance, journeyTime, pickupDelay }
 */
export const getAdlerQuote = async (jobDetails) => {
  try {
    const response = await axios.post("/api/adler/quote", jobDetails)
    return response.status === SUCCESS_STATUS ? response.data : false
  } catch (err) {
    console.error("Adler quote error:", err)
    return false
  }
}

/**
 * POST /api/bookings
 *
 * bookingData shape: same job fields as getAdlerQuote, plus:
 *   paystackReference  — reference string from react-paystack onSuccess
 *   quoteToken         — opaque token returned by getAdlerQuote
 *
 * Returns: { status, bookingNumber, grossPrice, currency }
 */
export const bookAdlerJob = async (bookingData) => {
  try {
    const response = await axios.post("/api/bookings", bookingData)
    return response.status === SUCCESS_STATUS ? response.data : false
  } catch (err) {
    console.error("Adler book error:", err)
    return false
  }
}
