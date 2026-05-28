import React, { useContext, useState } from "react"
import DriverBanner from "../components/driverBanner"
import backgroundImage from "../assets/image/heroImage.jpg"
import MidSectionCard from "../components/midSectionCard"
import BusinessForm from "../components/businessAccountForm"
import PersonalForm from "../components/personalAccountForm"

const Apply = () => {
  const [isChecked, setIsChecked] = useState(false)
  const handleCheckboxChange = () => {
    setIsChecked(!isChecked) // Toggle the checkbox value
  }

  return (
    <>
      <DriverBanner />
      <div className="bg-yellow-50 py-20">
        <div className="">
          <div className="w-full flex justify-center items-center">
            <div className="px-2">
              <input
                type="checkbox"
                id="checkbox"
                checked={isChecked} // Set the checked attribute based on state
                onChange={handleCheckboxChange} // Call the event handler on change
              />
              <label htmlFor="checkbox" className="text-xl text-gray-500 px-2">
                Business Account
              </label>
            </div>
            <div className="px-2">
              <input
                type="checkbox"
                id="checkbox"
                checked={!isChecked} // Set the checked attribute based on state
                onChange={handleCheckboxChange} // Call the event handler on change
              />
              <label htmlFor="checkbox" className="text-xl text-gray-500 px-2">
                Personal Account
              </label>
            </div>
          </div>
          <div className="w-full flex justify-center items-center">
            {isChecked ? <BusinessForm /> : <PersonalForm />}
          </div>
        </div>
      </div>
    </>
  )
}

export default Apply
