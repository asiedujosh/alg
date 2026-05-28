import React, { useContext, useState, useRef } from "react"
import BusinessBanner from "../components/businessbanner"
import backgroundImage from "../assets/image/heroImage.jpg"
import MidSectionCard from "../components/midSectionCard"
import BusinessForm from "../components/businessAccountForm"
import PersonalForm from "../components/personalAccountForm"

const Business = () => {
  const [isChecked, setIsChecked] = useState(false)
  const handleCheckboxChange = () => {
    setIsChecked(!isChecked) // Toggle the checkbox value
  }

  // Create a ref for the target section
  const sectionRef = useRef(null)

  // Event handler to scroll to the target section
  const scrollToSection = () => {
    sectionRef.current.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <>
      <BusinessBanner action={scrollToSection} />
      <div className="bg-white py-20">
        <div className="w-full flex justify-center items-center">
          <span className="text-3xl text-gray-800">
            ONE PLACE FOR ALL OF YOUR TRANSPORT AND DELIVERY NEEDS
          </span>
        </div>
        <div className="flex justify-center items-center w-2/3 mx-auto mt-6">
          <div className="mx-4 mr-4 w-1/2">
            <span className="text-2xl text-gray-800">
              BUILT FOR YOUR BUSINESS
            </span>
            <p className="mt-4 mr-2">
              We wholeheartedly believe the combination of our technology,
              people and fleet, affords our customers a best in class managed
              programme. By designing a tailored solution around the exact needs
              of your business (including private hire, courier and delivery
              services, support and analytics) we take the complexity out of
              your operations, making business transport trouble-free and
              cost-efficient – for every journey, every day, for everyone on
              your team.
            </p>
            <div className="mt-8">
              <span className="py-4 px-4 bg-black text-white cursor-pointer">
                OPEN AN ACCOUNT
              </span>
            </div>
            <div className="mt-8">
              <span className="text-xl mt-3">HELP AND SUPPORT</span>
            </div>
          </div>

          <div className="w-1/2 px-2">
            <img src={backgroundImage} alt="About Image" />
          </div>
        </div>
        <div className="ml-80 mt-20">
          <span className="text-3xl text-gray-800">
            COMMERCIALS DESIGNED AROUND YOU
          </span>
          <div className="flex w-full mr-80">
            <MidSectionCard />
            <MidSectionCard />
          </div>
        </div>
        <div className="bg-black py-10" ref={sectionRef}>
          <div className="w-full flex justify-center items-center">
            <div className="px-2">
              <input
                type="checkbox"
                id="checkbox"
                checked={isChecked} // Set the checked attribute based on state
                onChange={handleCheckboxChange} // Call the event handler on change
              />
              <label htmlFor="checkbox" className="text-xl text-gray-300 px-2">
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
              <label htmlFor="checkbox" className="text-xl text-gray-300 px-2">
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

export default Business
