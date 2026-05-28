import React, { useContext, useState, useEffect } from "react"
import { SIGNIN } from "../constants/signConstant"
import { AuthApiData } from "../contextApi/auth/authContextApi"
import SignField from "./signField"

const SignInComponent = () => {
  const { processLogin, isLoading, setIsLoading, registerStatus } =
    useContext(AuthApiData)
  const [formData, setFormData] = useState({
    username: null,
    password: null,
  })

  const handleInputChange = (data, field) => {
    setFormData({ ...formData, [field]: data })
  }

  const handleSubmit = () => {
    // console.log(formData)
    processLogin(formData)
  }

  return (
    <div>
      <h6 className="mb-4">{SIGNIN.title}</h6>
      {SIGNIN.field.map((item) => (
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
        LOGIN
      </button>
    </div>
  )
}

export default SignInComponent
