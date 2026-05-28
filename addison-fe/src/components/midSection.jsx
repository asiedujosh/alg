import MidSectionCard from "./midSectionCard"
import { SERVICE } from "../constants/serviceConstant"

const MidSection = () => {
  return (
    <div className="relative bg-gray-100 bg-center flex items-center justify-center py-10">
      <div className="container block md:flex w-full">
        <div>
          <h2 className="text-3xl flex justify-center md:text-5xl font-light mb-4 px-2 md:px-6">
            WHAT WE DO
          </h2>
          <div className="block md:flex md:justify-center md:space-x-4 mt-10">
            {SERVICE.field.map((item) => (
              <div>
                <div
                  className={`${
                    item.color === 1 ? "bg-white" : "bg-yellow-50"
                  } bg-opacity-90 shadow-lg p-4 w-100 h-100`}
                >
                  <img src={item.img} />
                  <div className="w-full text-center py-10">
                    <label className="font-medium my-6">{item.subTitle}</label>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="block md:flex md:justify-center md:space-x-4 mt-4">
            {SERVICE.field2.map((item) => (
              <div>
                <div
                  className={`${
                    item.color === 1 ? "bg-white" : "bg-yellow-50"
                  } bg-opacity-90 shadow-lg p-4 w-100 h-100`}
                >
                  <img src={item.img} />
                  <div className="w-full text-center py-10">
                    <label className="font-medium my-6">{item.subTitle}</label>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default MidSection
