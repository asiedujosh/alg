import { PaystackButton } from "react-paystack"

const PUBLIC_KEY =
  import.meta.env.VITE_PAYSTACK_PUBLIC_KEY ||
  "pk_test_69f8ef6ab98440ef35b6d95eff313562abebb523"

/**
 * @param {string}   email      - Payer's email address
 * @param {number}   amount     - Amount in major currency unit (e.g. 50.00 for GHS 50)
 * @param {string}   [currency] - ISO 4217 code, defaults to "GHS"
 * @param {object}   [metadata] - Extra data attached to the transaction
 * @param {Function} onSuccess  - Called with Paystack reference object on success
 * @param {Function} [onClose]  - Called when the payment modal is closed without completing
 */
const MakePaymentBtn = ({
  email,
  amount,
  currency = "GHS",
  metadata = {},
  onSuccess,
  onClose,
}) => {
  const componentProps = {
    email,
    // Paystack expects the smallest currency unit (pesewas, kobo, pence, cents)
    amount: Math.round(amount * 100),
    currency,
    metadata,
    channels: ["card", "mobile_money"],
    publicKey: PUBLIC_KEY,
    text: "Pay Now",
    onSuccess: (reference) => onSuccess && onSuccess(reference),
    onClose: () => onClose && onClose(),
  }

  return <PaystackButton {...componentProps} />
}

export default MakePaymentBtn
