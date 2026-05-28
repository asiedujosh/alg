import React, { useContext } from "react"
import backgroundImage from "../assets/image/heroImage.jpg"

const MidSectionCard = () => {
  return (
    <div className="mb-4 md:mb-0 px-4 max-w-1/2 z-40">
      <div className="px-4">
        <div className="bg-white bg-opacity-90 shadow-lg p-8">
          <div className="w-1/2 h-40 overflow-hidden">
            <img
              src={backgroundImage}
              alt="midsection card"
              className="w-1/2"
            />
          </div>
          <h2 className="text-3xl font-light mb-2">ALG CARS</h2>
          <div className="flex items-center justify-between mb-4">
            <ul>
              <li className="py-1 font-normal text-gray-500">
                Available now, today, tomorrow, everyday – business and personal
              </li>
              <li className="py-1 font-normal text-gray-500">
                Trust in us, the only large operator to hold a full 5 year TFL
                License
              </li>
              <li className="py-1 font-normal text-gray-500">
                With Ghana's largest fleet – now including Black Taxi
              </li>
            </ul>
          </div>
          <div>
            <button
              className="bg-yellow-500 hover:bg-yellow-700 text-black px-4 text-xl py-2 md:py-4 focus:outline-none focus:shadow-outline md:w-1/2"
              type="button"
            >
              LEARN MORE
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MidSectionCard
