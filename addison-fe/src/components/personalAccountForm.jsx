import React, { useContext, useState } from "react"
import SelectField from "../components/selectField"
import InputField from "../components/inputField"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
  faMapMarker,
  faUsers,
  faSuitcase,
} from "@fortawesome/free-solid-svg-icons"
import { PERSONALOPTIONS } from "../constants/personalConstant"

const PersonalForm = () => {
  const [personalRegistration, setPersonalRegistration] = useState({})

  const handleInputChange = (data, field) => {
    setPersonalRegistration({ ...personalRegistration, [field]: data })
  }

  return (
    <div className="w-1/3 mt-6">
      <div className="mb-6">
        <span className="text-xl text-gray-300">YOUR DETAILS</span>
      </div>
      {PERSONALOPTIONS.field.map((item) => (
        <div className="mb-2 justify-end">
          <div className="h-16 bg-white border-black border-2 mx-4">
            <div className="flex items-center">
              <span className="flex mb-2 ml-2 items-center">
                <FontAwesomeIcon icon={faMapMarker} />
              </span>
              <div>
                <span className="text-gray-500 px-3">{item.label}</span>
                <InputField
                  key={item.id}
                  field={item}
                  value={personalRegistration}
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
      <div className="mt-6 w-full flex justify-center items-center">
        <span className="bg-yellow-500 px-8 py-4 mt-4 cursor-pointer">
          SUBMIT
        </span>
      </div>
    </div>
  )
}

export default PersonalForm
