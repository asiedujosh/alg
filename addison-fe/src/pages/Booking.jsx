import React, { useContext, useState, useEffect } from "react"
import SelectField from "../components/selectField"
import InputField from "../components/inputField"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
  faMapMarker,
  faUsers,
  faSuitcase,
} from "@fortawesome/free-solid-svg-icons"
import { PICKUPOPTIONS } from "../constants/pickupConstant"
import { PAYMENTOPTIONS } from "../constants/paymentConstant"
import { CARSELECTIONCONSTANT } from "../constants/carSelectionConstant"
import { PASSENGEROPTIONS } from "../constants/passengerConstant"

const Booking = () => {
  const [booking, setBooking] = useState({
    pickup: "",
    dropOff: "",
    dateOfJourney: "",
  })

  const handleInputChange = (data, field) => {
    setBooking({ ...booking, [field]: data })
  }

  return (
    <div className="container w-full mx-auto mt-10 md:mt-20">
      <div className="block md:flex">
        <div className="w-full md:w-3/5 md:ml-40  mr-4">
          <div className="h-1/2 overflow-x-hidden">
            <div className="flex justify-end mb-4 mx-4 md:mx-0">
              <span className="border-gray-700 border-2 py-3 flex justify-center font-medium w-full">
                ACCOUNT
              </span>
              <span className="border-gray-700 border-2 py-3 border-l-0 bg-gray-700 text-yellow-500 flex justify-center font-medium w-full">
                PERSONAL
              </span>
            </div>
            <div className="bg-gray-200 bg-opacity-90 py-10">
              <div className="flex justify-between p-6">
                <span className="text-xl text-gray-500">JOURNEY DETAILS</span>
                <span className="text-xl text-gray-500">LONDON</span>
              </div>
              {PICKUPOPTIONS.field.map((item) => (
                <div className="mb-10 justify-end">
                  <div className="h-16 bg-white border-gray-700 border-2 mx-4">
                    <div className="flex items-center">
                      <span className="flex mb-2 ml-2 items-center">
                        <FontAwesomeIcon icon={faMapMarker} />
                      </span>
                      <div>
                        <span className="text-gray-500 px-3">{item.label}</span>
                        <SelectField
                          key={item.id}
                          field={item}
                          value={booking}
                          options={item.options}
                          change={(data, field) => {
                            handleInputChange(data, field)
                          }}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="w-full flex justify-end px-4">
                    <span className="text-gray-500 text-sm font-medium">
                      EDIT ADDRESS
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <div className="bg-gray-200 bg-opacity-90 py-10 mt-6">
              <div className="block md:flex justify-between p-6">
                <span className="text-xl text-gray-500">
                  {CARSELECTIONCONSTANT.title}
                </span>
                <span className="text-xl text-gray-500"></span>
              </div>
              {CARSELECTIONCONSTANT.field.map((item) => (
                <div className="mb-10 justify-end">
                  <div className="bg-white border-yellow-500 hover:border-yellow-700 hover:cursor-pointer border-2 mx-4 p-4 overflow-hidden">
                    <div className="block md:flex">
                      <div className="w-full md:w-1/3 flex justify-center items-center">
                        <img src={item.image} class="object-cover px-2" />
                      </div>
                      <div className="w-full md:w-2/3">
                        <div className="block md:flex justify-between my-4">
                          <span className="text-gray-500 px-2 text-xl font-medium">
                            {item.carType}
                          </span>
                          <div className="mt-4 md:mt-0">
                            <span className="px-2 py-2 bg-gray-300 rounded-sm">
                              <FontAwesomeIcon icon={faUsers} /> {item.seat}
                            </span>
                            <span className="px-2 py-2 bg-gray-300 rounded-sm mx-2">
                              <FontAwesomeIcon icon={faSuitcase} />{" "}
                              {item.baggage}
                            </span>
                          </div>
                        </div>
                        <p className="text-gray-500 px-3">{item.details}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="bg-gray-200 bg-opacity py-10 mt-6">
              <div className="flex justify-between p-6">
                <span className="text-xl text-gray-500">
                  {PAYMENTOPTIONS.title}
                </span>
                <span className="text-gray-500">SWITCH TO ACCOUNT</span>
              </div>
              {PAYMENTOPTIONS.field.map((item) => (
                <div className="mb-10 justify-end">
                  <div className="h-16 bg-white border-gray-700 border-2 mx-4">
                    <div className="flex items-center">
                      <span className="flex mb-2 ml-2 items-center">
                        <FontAwesomeIcon icon={faMapMarker} />
                      </span>
                      <div>
                        <span className="text-gray-500 px-3">{item.label}</span>
                        <SelectField
                          key={item.id}
                          field={item}
                          value={booking}
                          options={item.options}
                          change={(data, field) => {
                            handleInputChange(data, field)
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="bg-gray-200 bg-opacity py-10 mt-6">
              <div className="flex justify-between p-6">
                <span className="text-xl text-gray-500">
                  {PASSENGEROPTIONS.title}
                </span>
                <span className="text-gray-500">ALREADY A MEMBER? SIGN IN</span>
              </div>
              {PASSENGEROPTIONS.field.map((item) => (
                <div className="mb-10 justify-end">
                  <div className="h-16 bg-white border-gray-700 border-2 mx-4">
                    <div className="flex items-center">
                      <span className="flex mb-2 ml-2 items-center">
                        <FontAwesomeIcon icon={faMapMarker} />
                      </span>
                      <div>
                        <span className="text-gray-500 px-3">{item.label}</span>
                        <InputField
                          key={item.id}
                          field={item}
                          value={booking}
                          options={item.options}
                          change={(data, field) => {
                            handleInputChange(data, field)
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="h-2/3 bg-gray-700 w-full md:w-2/5 px-10 py-10 md:mr-80 overflow-hidden">
          <div></div>
          <div className="mb-6">
            <label className="block font-medium text-gray-400">FROM</label>
            <span className="block text-sm text-gray-300">
              Information required
            </span>
          </div>
          <div className="mb-6">
            <label className="block font-medium text-gray-400">TO</label>
            <span className="block text-sm text-gray-300">
              Information required
            </span>
          </div>
          <div className="mb-6">
            <label className="block font-medium text-gray-400">
              SERVICE TYPE
            </label>
            <span className="block text-sm text-gray-300">Select</span>
          </div>
          <div className="mb-6">
            <label className="block font-medium text-gray-400">
              PASSENGER DETAILS
            </label>
            <span className="block text-sm text-gray-300">
              Information required
            </span>
          </div>
          <div className="mb-6">
            <label className="block font-medium text-gray-400">
              PAYMENT DETAILS
            </label>
            <span className="block text-sm text-gray-300">Cash</span>
          </div>
          <div className="mt-6 bg-gray-500 px-6 py-4 cursor-pointer">
            <span className="text-gray-300">
              HAVE A PROMO? PLEASE SIGN IN TO USE
            </span>
          </div>
          <div className="flex mt-6 mb-6 bg-gray-500 px-6 py-6 justify-center items-center cursor-pointer">
            <span className="text-gray-300">BOOK NOW</span>
          </div>
          <span className="text-sm text-white">
            By booking you agree to our
            <em className="text-yellow-200 px-2">terms and conditions</em>
          </span>
        </div>
      </div>
    </div>
  )
}

export default Booking
