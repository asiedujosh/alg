import React, { useContext } from "react"
import backgroundVideo from "../assets/video/adisonleeBackVideo.mp4"
import HeroCard from "./herocard"

const HeroBanner = () => {
  return (
    <div
      className="relative bg-cover bg-center flex items-center"
      style={{ height: "110vh" }}
    >
      {/* Background Video */}
      <video
        className="absolute inset-0 w-full h-full heroVideo object-fit"
        src={backgroundVideo}
        autoPlay
        muted
        loop
      ></video>

      {/* Overlay */}
      {/* <div className="absolute inset-0 bg-black opacity-10 z-10"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent z-20"></div> */}

      {/* Hero Card */}
      {/* <div className="relative z-30">
        <HeroCard />
      </div> */}
    </div>
  )
}

export default HeroBanner
