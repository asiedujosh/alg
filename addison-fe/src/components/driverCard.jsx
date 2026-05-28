import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faCar } from "@fortawesome/free-solid-svg-icons"

const DriverCard = () => {
  return (
    <div className="flex bg-yellow-500 rounded-sm mb-6 w-80 px-4 py-4 mx-2">
      <span>
        <FontAwesomeIcon icon={faCar} />
      </span>
      <span className="text-black">
        Earn a guaranteed E5,000 in your first month! Plus get additional rental
        credits to use for your vehicle hire cost
      </span>
    </div>
  )
}

export default DriverCard
