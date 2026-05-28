import React from "react"
import { useNavigate } from "react-router-dom"

const CurtainPromptTwo = ({ closeModalFunction }) => {
  const navigate = useNavigate()

  const closeModal = () => {
    closeModalFunction(false)
  }

  const handleGoToSignUp = () => {
    closeModal()
    navigate("/signUp")
  }

  return (
    <div
      id="overlay"
      className="fixed bg-black bg-opacity-50 inset-0 z-40 flex flex-col justify-center items-center"
    >
      <span
        className="bg-gray-700 text-white text-lg p-4 mb-4 cursor-pointer rounded hover:bg-red-700"
        onClick={closeModal}
      >
        X
      </span>
      <div className="bg-gray-200 w-1/3 py-2 px-3 rounded shadow-xl">
        <div className="full flex justify-center mt-4">
          <h2 className="text-2xl font-semibold">Notice</h2>
        </div>

        <div className="flex justify-center items-center mt-8">
          <div className="px-10">
            <label className="text-xl text-red-700">
              Please sign up to book
            </label>
          </div>
        </div>

        <div className="w-full flex justify-center my-4">
          <button
            className="bg-yellow-500 hover:bg-yellow-700 text-black px-4 text-xl py-2 focus:outline-none focus:shadow-outline"
            onClick={handleGoToSignUp}
          >
            Go To Sign Up
          </button>
        </div>
      </div>
    </div>
  )
}

export default CurtainPromptTwo
