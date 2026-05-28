import React, { useState } from "react"
import MakePaymentBtn from "../paymentGateway/paystackView"

const CurtainPrompt = ({ promptTitle, data, closeModalFunction }) => {
  const [checkDone, setCheckDone] = useState(false)
  const [error, setError] = useState([])
  const closeModal = () => {
    closeModalFunction()
  }

  const checkingData = () => {
    let err = []
    data.name == null &&
      err.push({ id: 1, message: "Passenger Name not available" })
    data.phoneNo == null &&
      err.push({ id: 2, message: "Phone Number not available" })
    data.noOfPassengers == null &&
      err.push({ id: 3, message: "No of passengers" })
    data.distance == "" &&
      err.push({ id: 4, message: "Distance not available" })
    data.duration == "" &&
      err.push({ id: 5, message: "Duration not available" })
    data.pickUpLocation == "" &&
      err.push({ id: 6, message: "Pick up location not available" })
    data.dropOffLocation == "" &&
      err.push({ id: 7, message: "Drop off location not available" })
    data.startDate == "" &&
      err.push({ id: 8, message: "Start date not available" })
    data.pickUpTime == "" &&
      err.push({ id: 9, message: "Pick up time not available" })
    return err
  }

  const handlePay = () => {
    // setCheckDone(false)
    // //Check if all details are filled
    // let errorNo = checkingData()
    // console.log(errorNo)

    // if (errorNo.length > 0) {
    //   setError(errorNo)
    // } else {
    //   setCheckDone((prev) => !prev)
    // }
    setCheckDone((prev) => !prev)
  }

  return (
    <div
      id="overlay"
      className="fixed bg-black bg-opacity-50 inset-0 z-40 flex flex-col justify-center items-center"
    >
      <span
        className="bg-gray-700 text-white text-lg p-4 mb-4 cursor-pointer rounded hover:bg-red-700"
        onClick={closeModal}
      >
        X
      </span>
      <div className="bg-gray-200 w-1/3 py-2 px-3 rounded shadow-xl">
        <div className="full flex justify-center mt-4">
          <h2 className="text-2xl font-semibold">Booking Details</h2>
        </div>

        <div>
          {error.length > 0 &&
            error.map((item) => (
              <p className="text-sm text-red-500">{item.message}</p>
            ))}
        </div>

        <div className="flex justify-center space-x-10 mt-8">
          <div className="w-1/2 px-10">
            <div className="flex flex-col mb-4">
              <label className="text-sm text-gray-700">Pickup Location</label>
              <span className="text-lg text-gray-700">
                {data && data.pickUpLocation}
              </span>
            </div>
            <div className="flex flex-col mb-4">
              <label className="text-sm text-gray-700">Duration</label>
              <span className="text-lg text-gray-700">
                {data && data.duration}
              </span>
            </div>
            <div className="flex flex-col mb-4">
              <label className="text-sm text-gray-700">Service Type</label>
              <span className="text-lg text-gray-700">
                {data && data.serviceType}
              </span>
            </div>
            <div className="flex flex-col mb-4">
              <label className="text-sm text-gray-700">Pickup Date</label>
              <span className="text-lg text-gray-700">
                {data && data.startDate}
              </span>
            </div>
          </div>

          <div className="w-1/2 px-10">
            <div className="flex flex-col mb-4">
              <label className="text-sm text-gray-700">Dropoff Location</label>
              <span className="text-lg text-gray-700">
                {data && data.dropOffLocation}
              </span>
            </div>
            <div className="flex flex-col mb-4">
              <label className="text-sm text-gray-700">Distance</label>
              <span className="text-lg text-gray-700">
                {data && data.distance}
              </span>
            </div>
            <div className="flex flex-col mb-4">
              <label className="text-sm text-gray-700">Car</label>
              <span className="text-lg text-gray-700">
                {data && data.carSelected.carType}
              </span>
            </div>
            <div className="flex flex-col mb-4">
              <label className="text-sm text-gray-700">Pickup Time</label>
              <span className="text-lg text-gray-700">
                {data && data.pickUpTime}
              </span>
            </div>
          </div>
        </div>
        <hr className="" />
        <div className="w-full flex justify-center space-x-10 border-y-2 border-gray-300 py-4">
          <span className="text-gray-700 text-2xl">Fee</span>
          <span className="text-gray-700 text-2xl">
            GH {data && data.price}
          </span>
        </div>
        <div className="w-full flex justify-center my-4">
          {!checkDone && (
            <button
              className="bg-yellow-500 hover:bg-yellow-700 text-black px-4 text-xl py-2 focus:outline-none focus:shadow-outline"
              onClick={handlePay}
            >
              Book
            </button>
          )}

          {checkDone && (
            <button className="bg-green-500 hover:bg-green-700 text-black px-4 text-xl py-2 focus:outline-none focus:shadow-outline">
              <MakePaymentBtn data={data} />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default CurtainPrompt
