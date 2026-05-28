import React, { useState, useRef } from "react"
import InputField from "../components/inputField"
import emailjs from "@emailjs/browser"
import { notify } from "../utils/responseUtils"
import { BAD_REQUEST_STATUS, SUCCESS_STATUS } from "../constants/constant"
import TextArea from "../components/TextArea"
import { ADDBOOK } from "../constants/bookConstant"

const BookForm = () => {
  const form = useRef()
  const [formData, setFormData] = useState({})

  const handleInputChange = (data, field) => {
    setFormData({ ...formData, [field]: data })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    emailjs
      .sendForm("service_la0vecd", "template_ltow0ta", form.current, {
        publicKey: "2oe2OmfT_noO3Q678",
      })
      .then(
        () => {
          e.target.reset()
          alert("Message sent successfully")
          notify(SUCCESS_STATUS)
        },
        (error) => {
          alert("Message failed")
          console.log(error)
          notify(BAD_REQUEST_STATUS)
        }
      )
  }

  return (
    <div className="mx-4 mt-10">
      <div className="bg-gray-200 rounded-md shadow-sm w-full px-4 md:w-1/2 flex flex-col justify-center md:mx-auto my-40">
        <div>
          <h2 className="text-gray-500 text-xl md:text-2xl text-center py-4">
            Book A Tour
          </h2>
        </div>
        <form ref={form} onSubmit={handleSubmit}>
          {ADDBOOK.fieldDetail.map((item) => (
            <div className="mb-4 md:mb-4 justify-end w-full">
              <div className="flex flex-col bg-white border-gray-700 border-2 mx-4">
                <div className="flex items-center w-full">
                  <span className="flex mb-8 ml-2 items-center">
                    {item.icon && <FontAwesomeIcon icon={item.icon} />}
                  </span>
                  {item.name == "message" ? (
                    <div>
                      <TextArea
                        label={item.label}
                        field={item}
                        value={formData}
                        change={(data, field) => {
                          handleInputChange(data, field)
                        }}
                      />
                    </div>
                  ) : (
                    <div>
                      <span className="text-gray-500 px-3">{item.label}</span>
                      <InputField
                        key={item.id}
                        field={item}
                        value={formData}
                        options={item.options}
                        change={(data, field) => {
                          handleInputChange(data, field)
                        }}
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
          <div className="w-full flex mb-6 justify-center ">
            <input
              type="submit"
              value="Send"
              className="bg-yellow-500 hover:bg-yellow-700 text-black px-6 sm:px-8 text-sm sm:text-lg md:text-xl py-3 sm:py-4 md:py-5 focus:outline-none focus:shadow-outline mt-4 sm:mt-6"
            />
          </div>
        </form>
      </div>
    </div>
  )
}

export default BookForm
