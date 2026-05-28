import React, { useState, createContext, useEffect } from "react"

export const GlobalApiData = createContext()

const GlobalApiDataProvider = (props) => {
  const [mobileBar, setMobileBar] = useState(false)

  return (
    <GlobalApiData.Provider
      value={{
        mobileBar,
        setMobileBar,
      }}
    >
      {props.children}
    </GlobalApiData.Provider>
  )
}

export default GlobalApiDataProvider
