import React, { useContext, useEffect } from "react"
import CustomBanner from "../components/customBanner"
import { GlobalApiData } from "../contextApi/global/globalContextApi"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faEnvelope } from "@fortawesome/free-solid-svg-icons"

const Tour = ({ title, subTitle, passage, timer, bookText, backImg }) => {
  const { mobileBar, setMobileBar } = useContext(GlobalApiData)

  useEffect(() => {
    setMobileBar(false)
  }, [])

  return (
    <>
      <CustomBanner bannerTitle={title} timer={timer} backImg={backImg} />
      <div className="bg-white py-10 md:py-20">
        <div className="w-full flex flex-col justify-center items-center text-center">
          <span className="text-xl sm:text-2xl md:text-3xl text-gray-800">
            {subTitle}
          </span>
        </div>
        <div className="flex flex-col justify-center items-center w-11/12 sm:w-4/5 md:w-2/3 lg:w-1/2 mx-auto mt-4 sm:mt-6">
          <div className="w-full px-4 sm:px-6 md:px-8 lg:px-10">
            <p className="mt-4">{passage}</p>
            <p className="font-semibold text-lg sm:text-xl mt-4 sm:mt-6">
              {bookText}
            </p>
          </div>
        </div>

        <hr className="mt-6" />
        <div className="w-11/12 sm:w-4/5 md:w-2/3 lg:w-1/2 mx-auto flex flex-col sm:flex-row justify-center items-center sm:space-x-8 mt-4 sm:mt-6">
          <div className="flex flex-col items-center sm:items-start mb-4 sm:mb-0">
            <label className="block text-center sm:text-left">
              Email For Inquiries
            </label>
            <span className="font-semibold text-lg sm:text-xl text-center sm:text-left">
              bookings@algtransportandlogistics.com
            </span>
          </div>
          <div className="flex flex-col items-center sm:items-start">
            <label className="block text-center sm:text-left">Whatsapp</label>
            <span className="font-semibold text-lg sm:text-xl text-center sm:text-left">
              +233 (0) 263 624 895
            </span>
          </div>
        </div>
      </div>
    </>
  )
}

export default Tour
