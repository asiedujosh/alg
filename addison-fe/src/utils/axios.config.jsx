import { URL, TIMEOUT } from "../constants/constant"
import axios from "axios"
import cookieMethods from "./cookieUtils"

const instance = axios.create({
  baseURL: URL,
  timeout: TIMEOUT,
  withCredentials: true,
  crossDomain: true,
  headers: {
    "x-Requested-with": "XMLHttpRequest",
    Accept: "application/json",
  },
})

let refToken
let data = cookieMethods.getCookies()
if (data) refToken = data.refreshToken

instance.interceptors.response.use(
  (response) => response,
  async (error) => {
    // Network errors (CORS block, timeout, no connection) have no response object.
    // Guard before touching error.response so we don't throw a secondary crash.
    if (!error.response) {
      return Promise.reject(error)
    }

    if (error.response.status === 401) {
      try {
        const response = await axios.post("/admin/auth/refreshToken", { refToken })
        if (response.status === 200) {
          cookieMethods.setCookies(
            response.data.accessToken,
            response.data.refreshToken
          )
          axios.defaults.headers.common[
            "Authorization"
          ] = `Bearer ${response.data.accessToken}`
          return instance(error.config)
        }
      } catch (_) {
        // refresh failed — fall through and reject with the original error
      }
    }

    return Promise.reject(error)
  }
)

export default instance
