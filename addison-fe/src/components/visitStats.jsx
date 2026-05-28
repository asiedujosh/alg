import React, { useContext } from "react";
// Import the context you created
import { VisitorApiData } from "../contextApi/visitors/visitorContextApi";

const VisitStats = () => {
  // Consume the data from your Context API
  const { visitorStats, isLoading } = useContext(VisitorApiData);

  console.log(visitorStats);

  return (
    <div
      className="relative w-full py-20 bg-cover bg-center flex items-center justify-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80')",
      }}
    >
      {/* Overlay to darken background slightly */}
      <div className="absolute inset-0 bg-black/10"></div>

      <div className="relative flex flex-col md:flex-row gap-6 px-4">
        {/* Visits This Year Card */}
        <div className="w-64 h-40 bg-white/40 backdrop-blur-md border border-white/20 rounded-sm flex flex-col items-center justify-center shadow-lg">
          <p className="text-gray-800 text-lg font-medium mb-2">
            Visits This Year
          </p>
          <h2 className="text-black text-4xl font-extrabold">
            {isLoading ? "..." : visitorStats.yearly}
          </h2>
        </div>

        {/* Visits This Month Card */}
        <div className="w-64 h-40 bg-white/40 backdrop-blur-md border border-white/20 rounded-sm flex flex-col items-center justify-center shadow-lg">
          <p className="text-gray-800 text-lg font-medium mb-2">
            Visits This Month
          </p>
          <h2 className="text-black text-4xl font-extrabold">
            {isLoading ? "..." : visitorStats.monthly}
          </h2>
        </div>

        {/* Visits This Today */}
        <div className="w-64 h-40 bg-white/40 backdrop-blur-md border border-white/20 rounded-sm flex flex-col items-center justify-center shadow-lg">
          <p className="text-gray-800 text-lg font-medium mb-2">Visits Today</p>
          <h2 className="text-black text-4xl font-extrabold">
            {isLoading ? "..." : visitorStats.today}
          </h2>
        </div>
      </div>
    </div>
  );
};

export default VisitStats;
