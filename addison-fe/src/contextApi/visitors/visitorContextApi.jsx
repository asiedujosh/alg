import React, { createContext, useState, useEffect } from "react";
import { recordVisitor, getVisitorStats } from "./visitor"; // Assuming you named the service file this

export const VisitorApiData = createContext();

const VisitorApiDataProvider = (props) => {
  const [visitorStats, setVisitorStats] = useState({
    yearly: "0",
    monthly: "0",
    today: "0",
  });
  const [isLoading, setIsLoading] = useState(false);

  // Function to record the visitor and update the state with fresh stats
  const processRecordVisit = async () => {
    setIsLoading(true);
    try {
      // 1. Tell the backend a visitor has arrived
      await recordVisitor();

      // 2. Fetch the updated counts for our display
      const response = await getVisitorStats();
      if (response) {
        setVisitorStats({
          yearly: response.yearly,
          monthly: response.monthly,
          today: response.today,
        });
      }
    } catch (error) {
      console.error("Context Error: Failed to process visitor data", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Trigger recording and fetching stats when the site/provider loads
  useEffect(() => {
    processRecordVisit();
  }, []);

  return (
    <VisitorApiData.Provider
      value={{
        visitorStats,
        isLoading,
        refreshStats: processRecordVisit, // Exporting this in case you want a manual refresh
      }}
    >
      {props.children}
    </VisitorApiData.Provider>
  );
};

export default VisitorApiDataProvider;
