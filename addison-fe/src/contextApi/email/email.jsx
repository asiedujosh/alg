import axios from "axios";
import { SUCCESS_STATUS, URL } from "../../constants/constant";

export const sendEmail = async (data) => {
  try {
    let response = await axios.post(`${URL}/api/send-support-email`, data);
    console.log(response);
    if (response.status == SUCCESS_STATUS) {
      return response.data;
    } else {
      return false;
    }
  } catch (err) {
    console.log("Sending Email Error: ", err);
  }
};
