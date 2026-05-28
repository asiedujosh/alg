import backgroundImage from "../assets/image/travelBackground.png"

const ThirdSection = () => {
  return (
    <div
      className="relative bg-cover bg-black bg-center flex items-center 
    justify-center py-20"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="absolute inset-0 bg-black opacity-20 z-10"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent z-20"></div>
      <div className="container block md:flex w-3/4 z-40 justify-center">
        <div className="text-center">
          <h2 className="text-white text-xl sm:text-2xl md:text-4xl font-bold">
            EZCAPE 2 CONVENIENCE
          </h2>
          <hr className="bg-white text-white mx-20 my-4" />
          <p className="text-white md:text-xl">
            “Ezcape 2 Convenience” is a very specific product offering tailored
            to promote local tourism, bundling service offerings of partner
            hotels with car rentals. With the appropriate members of our target
            market stuck in their various homes with close to nowhere to go, for
            the satisfaction of their recreational needs; “Ezcape 2 Convenience”
            seeks to have them been chauffeured in a car of their choosing to
            and fro, to a partner hotel to experience luxurious recreational
            relief while still observing the health protocols relevant to the
            pandemic.
          </p>
        </div>
      </div>
    </div>
  )
}

export default ThirdSection
