import React, { useContext, useState, useEffect } from "react"
import backgroundImage from "../assets/image/heroImage.jpg"
import SignInComponent from "../components/signIn"
import SignUpComponent from "../components/signUp"
import { AuthApiData } from "../contextApi/auth/authContextApi"
import { useNavigate } from "react-router-dom"

const SignPage = () => {
  const { registerStatus, isAuthenticated } = useContext(AuthApiData)
  const [signUpMode, setSignUpMode] = useState(false)

  const navigate = useNavigate()

  useEffect(() => {
    if (registerStatus || isAuthenticated) {
      navigate("/")
    }
  }, [isAuthenticated, registerStatus, navigate])

  const signUpChange = () => {
    setSignUpMode((prev) => !prev)
  }

  return (
    <div
      className="relative bg-cover bg-center flex items-center justify-center min-h-screen"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      {/* Background Overlays */}
      <div className="absolute inset-0 bg-black opacity-30 z-10"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent z-20"></div>

      {/* Main Content */}
      <div className="relative z-40 w-full max-w-lg mt-20 md:mt-10 p-4 md:p-8 lg:p-12">
        <div className="bg-white bg-opacity-90 shadow-lg p-6 md:p-8 rounded-lg">
          {signUpMode ? <SignUpComponent /> : <SignInComponent />}
          <div className="mt-4 text-center">
            {signUpMode ? (
              <span
                className="text-gray-500 font-medium text-sm cursor-pointer"
                onClick={signUpChange}
              >
                Already a member? Go to Login
              </span>
            ) : (
              <span
                className="text-gray-500 font-medium text-sm cursor-pointer"
                onClick={signUpChange}
              >
                Not a member yet? Sign Up
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default SignPage
