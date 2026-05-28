import React, { useContext, useState } from "react"
import { SIGNUP } from "../constants/signConstant"
import { AuthApiData } from "../contextApi/auth/authContextApi"
import CountrySelector from "./selectCountry"
import UploadFile from "./uploadFile"

import SignField from "./signField"

const SignUpComponent = () => {
  const { processRegister } = useContext(AuthApiData)
  const [citizen, setCitizen] = useState(false)
  const [formData, setFormData] = useState({
    username: null,
    confirmPassword: null,
    password: null,
  })

  const handleInputChange = (data, field) => {
    setFormData({ ...formData, [field]: data })
  }

  const handleSubmit = () => {
    console.log(formData)
    //processRegister(formData)
  }

  const handleSwapCitizen = () => {
    setCitizen((prev) => !prev)
  }

  return (
    <div>
      <h6 className="mb-4">{SIGNUP.title}</h6>
      {SIGNUP.fieldOne.map((item) => (
        <SignField
          key={item.id}
          field={item}
          label={true}
          value={formData}
          defaultVal={item.defaultValue}
          readOnly={item.readOnly}
          change={(data, field) => {
            handleInputChange(data, field)
          }}
        />
      ))}
      {!citizen ? (
        SIGNUP.fieldTwoGhana.map((item) => (
          <>
            <div className="w-full mb-4">
              <span
                className="text-yellow-700 font-medium text-sm cursor-pointer"
                onClick={handleSwapCitizen}
              >
                Click if a Foreigner
              </span>
            </div>
            <SignField
              key={item.id}
              field={item}
              label={true}
              value={formData}
              defaultVal={item.defaultValue}
              readOnly={item.readOnly}
              change={(data, field) => {
                handleInputChange(data, field)
              }}
            />
            <div className="mb-4">
              <UploadFile change={handleInputChange} />
            </div>
          </>
        ))
      ) : (
        <>
          <div className="w-full mb-4">
            <span
              className="text-yellow-700 font-medium text-sm cursor-pointer"
              onClick={handleSwapCitizen}
            >
              Click if a Ghanaian
            </span>
          </div>
          <div className="mb-6">
            <label
              className="block text-gray-700 text-sm font-bold mb-1"
              htmlFor="Country"
            >
              Country
            </label>
            <CountrySelector />
          </div>
        </>
      )}

      {SIGNUP.fieldThree.map((item) => (
        <SignField
          key={item.id}
          field={item}
          label={true}
          value={formData}
          defaultVal={item.defaultValue}
          readOnly={item.readOnly}
          change={(data, field) => {
            handleInputChange(data, field)
          }}
        />
      ))}
      <button
        className="bg-yellow-500 hover:bg-yellow-700 text-black  px-4 text-xl py-2 focus:outline-none focus:shadow-outline"
        onClick={() => {
          handleSubmit()
        }}
      >
        SIGNUP
      </button>
    </div>
  )
}

export default SignUpComponent
