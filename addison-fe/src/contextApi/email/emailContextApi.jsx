import React, { useState, createContext, useEffect } from "react";
import { sendEmail } from "./email";

export const EmailApiData = createContext();

const EmailApiDataProvider = (props) => {
  const [isLoading, setIsLoading] = useState(false);

  const processSendEmail = async (data) => {
    setIsLoading(true);
    //console.log(data);
    try {
      const response = await sendEmail(data);
      if (response) {
        return true;
      } else {
        return false;
      }
    } catch (error) {
      console.error("Context Error: Failed to send email", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <EmailApiData.Provider
      value={{
        processSendEmail,
        isLoading,
      }}
    >
      {props.children}
    </EmailApiData.Provider>
  );
};

export default EmailApiDataProvider;
