import React, { useContext } from "react"
import { Link } from "react-router-dom"

const HeroCard = () => {
  return (
    <div className="px-2 md:px-4 z-40">
      <div className="px-2 md:px-4 ml-0 md:ml-40">
        <div className="bg-white bg-opacity-90 shadow-lg p-4 md:p-8">
          <h2 className="text-3xl md:text-5xl font-light mb-2">
            CARS, COURIERS, AND
          </h2>
          <h2 className="text-3xl md:text-5xl font-semibold mb-6">
            CAR RENTALS (SELF DRIVE)
          </h2>
          <p className="mb-4"></p>
          <div className="flex items-center justify-between mb-4">
            <Link
              to="/booking"
              onClick={() => {
                console.log("We are going")
              }}
              className="bg-yellow-500 hover:bg-yellow-700 text-black  px-4 text-xl py-4 focus:outline-none focus:shadow-outline"
              type="button"
            >
              GET A QUOTE
            </Link>
          </div>
          <div>
            <Link
              to="/driver"
              className="text-gray-600 font-normal cursor-pointer"
            >
              BECOME AN ALG DRIVER
              <hr className="border-t border-gray-300 my-2" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HeroCard
