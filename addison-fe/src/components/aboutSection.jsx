import backgroundImage from "../assets/image/heroAbout.jpg"

const AboutSection = () => {
  return (
    <div className="relative bg-black bg-center flex items-center justify-center py-20">
      <div className="container block md:flex w-full">
        <div className="items-center block md:flex md:flex-1 md:mr-0 md:justify-end md:px-10">
          <div className="w-full md:w-4/5 mb-8 md:mb-0">
            <img src={backgroundImage} alt="About Image" />
          </div>
        </div>
        <div className="block md:items-center md:flex-1 md:justify-center px-4 md:px-10">
          <h6 className=" text-white px-4 text-xl mb-4">WHO WE ARE</h6>
          <div className="md:w-4/5 mb-4">
            <p className="text-white px-4">
              ALG Transport And Logistics formerly Addison Lee Ghana Limited, is
              a Ghanaian owned Transport and Logistics company managed by owners
              with local and international expertise, knowledge and experience
              with a combined industry know-how of twenty five (25) years.
            </p>
            <p className="text-white px-4 mt-2">
              ALG's rich directorial experience stems from the experience in the
              car rental industry in Ghana, private car hire and dispatch
              services from Addison Lee Limited (London, UK). We use technology
              to improve the experience of all involved from office staff,
              drivers and customer experience.
            </p>
          </div>
          <button
            className="bg-yellow-500 hover:bg-yellow-700 text-black  ml-4 px-4 text-xl py-2 md:py-4 focus:outline-none focus:shadow-outline md:w-1/2"
            type="button"
          >
            LEARN MORE
          </button>
        </div>
      </div>
    </div>
  )
}

export default AboutSection
