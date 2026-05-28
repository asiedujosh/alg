import React, { useContext } from "react";
import backgroundImage from "../assets/image/heroImage.jpg";

const DriverBanner = () => {
  return (
    <div
      className="relative bg-cover bg-center flex items-center"
      style={{ backgroundImage: `url(${backgroundImage})`, height: "40vh" }}
    >
      <div className="absolute inset-0 bg-black opacity-10 z-10"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent z-20">
        <div className="z-40 w-full h-80 flex justify-center items-center">
          <h2 className="text-white text-5xl">BECOME AN ALG DRIVER</h2>
        </div>
      </div>
    </div>
  );
};

export default DriverBanner;
