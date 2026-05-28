import React, { useContext } from "react"
import DriverBanner from "../components/driverBanner"
import DriverCard from "../components/driverCard"
import MidSectionCard from "../components/midSectionCard"

const Driver = () => {
  return (
    <>
      <DriverBanner />
      <div
        className="w-full flex justify-center items-center "
        style={{ marginTop: -20 }}
      >
        <span className="px-4 py-2 bg-yellow-500 text-black z-50 rounded-sm">
          DRIVE FOR ADDISON LEE NOW
        </span>
      </div>
      <div className="bg-white">
        <div className="w-full flex justify-center items-center my-10">
          <h2 className="text-gray-500 text-2xl">
            START YOUR CAREER WITH ADDISON LEE TODAY
          </h2>
        </div>
        <div className="w-full flex justify-center items-center mx-auto">
          <div className="block">
            <DriverCard />
            <DriverCard />
            <DriverCard />
            <DriverCard />
          </div>
          <div className="block">
            <DriverCard />
            <DriverCard />
            <DriverCard />
            <DriverCard />
          </div>
          <div className="block">
            <DriverCard />
            <DriverCard />
            <DriverCard />
            <DriverCard />
          </div>
        </div>
        <div className="flex w-full justify-center items-center my-6">
          <span className="px-4 py-2 bg-black text-yellow-500 z-50 rounded-sm">
            ALREADY HAVE A CAR?
          </span>
        </div>
      </div>
      <div className="bg-gray-200 py-10 px-20" style={{ marginTop: 20 }}>
        <div className="flex justify-center items-center">
          <MidSectionCard />
          <MidSectionCard />
        </div>
      </div>
    </>
  )
}

export default Driver
