import React, { createContext, useState, useEffect } from "react"
import { notify } from "../../utils/responseUtils"
import { BAD_REQUEST_STATUS } from "../../constants/constant"
import axios from "../../utils/axios.config"

import { login, register, retrieve, logout } from "./auth"
import cookieMethods from "../../utils/cookieUtils"

export const AuthApiData = createContext()

const AuthApiDataProvider = (props) => {
  const [userProfile, setUserProfile] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [registerStatus, setRegisterStatus] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    fetchUser()
  }, [])

  const fetchUser = async () => {
    if (!isAuthenticated) {
      const userSession = await processRetrieve()
      if (userSession) {
        setIsAuthenticated(true)
      }
    }
  }

  //   const router = useRouter()

  const processLogin = async (data) => {
    let response = await login(data)
    if (response) {
      setUserProfile(response.data.data)
      // set the cookie
      cookieMethods.setCookies(
        response.data.access_token,
        response.data.refresh_token
      )
      axios.defaults.headers.common[
        "Authorization"
      ] = `Bearer ${response.data.access_token}`
      setIsAuthenticated(true)
      setIsLoading(false)
    } else {
      setIsLoading(false)
      notify(BAD_REQUEST_STATUS, "Invalid Username/Password")
    }
  }

  const processRegister = async (data) => {
    let response = await register(data)
    if (response) {
      setUserProfile(response.data.data)
      cookieMethods.setCookies(
        response.data.access_token,
        response.data.refresh_token
      )
      axios.defaults.headers.common[
        "Authorization"
      ] = `Bearer ${response.data.access_token}`
      setRegisterStatus(true)
      setIsAuthenticated(true)
      // console.log(response)
    }
  }

  const processRetrieve = async () => {
    let cookieData = cookieMethods.getCookies()
    if (!cookieData.refreshToken) return false
    axios.defaults.headers.common[
      "Authorization"
    ] = `Bearer ${cookieData.refreshToken}`

    let response = await retrieve()
    if (response) {
      setUserProfile(response.user)
      setIsAuthenticated(true)
      return true
    } else {
      return false
    }
  }

  const processLogout = async () => {
    let cookieData = cookieMethods.getCookies()
    if (!cookieData.refreshToken) return false
    axios.defaults.headers.common[
      "Authorization"
    ] = `Bearer ${cookieData.refreshToken}`
    let response = await logout()
    if (response) {
      cookieMethods.deleteCookies()
      setUserProfile(null)
      setIsAuthenticated(false)
      return false
    }
  }

  return (
    <AuthApiData.Provider
      value={{
        registerStatus,
        userProfile,
        setUserProfile,
        isAuthenticated,
        setIsAuthenticated,
        processRetrieve,
        isLoading,
        setIsLoading,
        processLogin,
        processRegister,
        processLogout,
      }}
    >
      {props.children}
    </AuthApiData.Provider>
  )
}

export default AuthApiDataProvider
