import React, { useContext } from "react"
import backgroundImage from "../assets/image/heroImage.jpg"
import CountdownTimer from "../utils/countdownTimer"
import { Link } from "react-router-dom"

const CustomBanner = ({ bannerTitle, timer, backImg }) => {
  const handleSubmit = () => {
    alert("Work in Progress")
  }
  return (
    <div
      className="relative bg-cover bg-center flex items-center"
      style={{ backgroundImage: `url(${backImg})`, height: "50vh" }}
    >
      <div className="absolute inset-0 bg-black opacity-10 z-10"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent z-20">
        <div className="z-40 w-full h-full flex flex-col justify-center items-center p-4 sm:p-8">
          <h2 className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-center">
            {bannerTitle}
          </h2>
          {timer && (
            <div className="w-full flex justify-center mt-4 sm:mt-8">
              <CountdownTimer targetDate={timer} />
            </div>
          )}

          <div>
            <Link to="/bookTour">
              <button className="bg-yellow-500 hover:bg-yellow-700 text-black px-4 sm:px-6 text-sm sm:text-lg md:text-xl py-2 sm:py-3 md:py-4 focus:outline-none focus:shadow-outline mt-4 sm:mt-6">
                Book Now
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CustomBanner
