import axios from "axios";
import { SUCCESS_STATUS, URL } from "../../constants/constant";

/**
 * Records a new visitor session
 */
export const recordVisitor = async () => {
  try {
    // Note: We don't usually need to pass 'data' as the backend
    // extracts IP and User-Agent from the request headers.
    let response = await axios.post(`${URL}/api/visitors/record`);
    console.log(response);
    if (response.status === SUCCESS_STATUS) {
      return response.data;
    } else {
      return false;
    }
  } catch (err) {
    console.error("Visitor Record Error:", err);
    return false;
  }
};

/**
 * Fetches Monthly and Yearly visitor counts
 */
export const getVisitorStats = async () => {
  try {
    let response = await axios.get(`${URL}/api/visitors/stats`);
    console.log(response);
    if (response.status === SUCCESS_STATUS) {
      return response.data; // Expected: { yearly: "10,000", monthly: "400" }
    } else {
      return false;
    }
  } catch (err) {
    console.error("Visitor Stats Fetch Error:", err);
    return false;
  }
};
