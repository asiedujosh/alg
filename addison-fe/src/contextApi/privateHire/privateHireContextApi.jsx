import React, { createContext, useState } from "react"
import { notify } from "../../utils/responseUtils"
import { BAD_REQUEST_STATUS, SUCCESS_STATUS } from "../../constants/constant"

import { addPrivateHire } from "./privateHire"

export const PrivateHireApiData = createContext()

const PrivateHireApiDataProvider = (props) => {
  const [buttonLoad, setButtonLoad] = useState(false)
  const [privateHireList, setPrivateHireList] = useState([])
  const [searchPrivateHire, setSearchPrivateHire] = useState([])
  const [searchPaginationData, setSearchPaginationData] = useState(null)
  const [paginationData, setPaginationData] = useState()

  const processAddPrivateHire = async (data) => {
    let response = await addPrivateHire(data)
    if (response) {
      //   processGetAllExams()
      notify(SUCCESS_STATUS)
    }
  }

  //   const processSearchPrivateHire = async (data) => {
  //     let responseOnSearch = await searchPrivateHireRecords(data)
  //     if (responseOnSearch) {
  //       setSearchPrivateHire(responseOnSearch.data.data)
  //     }
  //   }

  //   const processGetAllPrivateHire = async (data) => {
  //     let response = await getAllPrivateHire(data || 1)
  //     if (response) {
  //       setPrivateHireList(response.data.data.data)
  //       setPaginationData(response.data.pagination)
  //     }
  //   }

  //   const processUpdatePrivateHire = async (data) => {
  //     let response = await editPrivateHire(data)
  //     if (response) {
  //       processGetAllPrivateHire()
  //       notify(SUCCESS_STATUS)
  //     }
  //   }

  //   const processDeletePrivateHire = async (data) => {
  //     // console.log(data)
  //     let response = await deletePrivateHire(data)
  //     if (response) {
  //       processGetAllPrivateHire()
  //       notify(SUCCESS_STATUS)
  //     }
  //   }

  return (
    <ExamApiData.Provider
      value={{
        processAddPrivateHire,
        buttonLoad,
        setButtonLoad,
      }}
    >
      {props.children}
    </ExamApiData.Provider>
  )
}

export default PrivateHireApiDataProvider
