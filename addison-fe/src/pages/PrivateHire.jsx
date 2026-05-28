import React, { useContext, useState, useEffect, useRef } from "react";
import {
  useJsApiLoader,
  GoogleMap,
  Marker,
  Autocomplete,
  DirectionsRenderer,
} from "@react-google-maps/api";
import SelectField from "../components/selectField";
import InputField from "../components/inputField";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLocationDot,
  faTaxi,
  faUsers,
  faSuitcase,
  faCarSide,
} from "@fortawesome/free-solid-svg-icons";
import { PICKUPOPTIONS } from "../constants/privateHireConstant";
import CurtainPrompt from "../components/curtainPrompt";
import CurtainPromptTwo from "../components/curtainPromptTwo";
import { AuthApiData } from "../contextApi/auth/authContextApi";
import convertDistance from "../utils/convertDistance";
import {
  CARSELECTIONCONSTANT,
  FUELPRICE,
  NOOFJOBS,
  DISCOUNT,
  METERPERMILE,
} from "../constants/carSelectionConstant";
import {
  PASSENGEROPTIONS,
  PRIVATEHIREPASSENGERFIELD,
} from "../constants/passengerConstant";

const PrivateHire = () => {
  const { userProfile } = useContext(AuthApiData);
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAP_API,
    libraries: ["places"],
  });

  const center = { lat: 5.5695, lng: -0.2154 };
  const [directionsResponse, setDirectionsResponse] = useState(null);
  const [processBooking, setProcessBooking] = useState(false);
  const [signUp, setSignUp] = useState(false);
  const [pickError, setPickError] = useState([]);

  const [privateHire, setPrivateHire] = useState({
    serviceType: "Pick & Drop (P/D)",
    vehicleType: "ECONOMY(ECO)",
    carSelected: {
      id: 1,
      carType: "KIA MORNING",
      details: "Via a pre-booking service, our Standard Taxi Service...",
      image: "",
      seat: 4,
      baggage: 2,
      fuel: 35,
      maintenance: 100,
    },
    name: null,
    phoneNo: null,
    noOfPassengers: null,
    distance: "",
    duration: "",
    pickUpLocation: "",
    dropOffLocation: "",
    startDate: null,
    pickUpTime: null,
    price: 0,
  });

  const pickupLocationRef = useRef();
  const dropoffLocationRef = useRef();

  const handleInputChange = (data, field) => {
    setPrivateHire({ ...privateHire, [field]: data });
  };

  const handleOnChange = (e) => {
    setPrivateHire({ ...privateHire, [e.target.name]: e.target.value });
  };

  const selectCar = (item) => {
    setPrivateHire({ ...privateHire, carSelected: item });
  };

  const handleCalculate = async () => {
    if (!privateHire.distance) return toast.error("Please check route first.");

    let distanceInMiles = convertDistance(privateHire.distance) * METERPERMILE;
    let pricePerMile =
      distanceInMiles > 3 ? 15 + 3.4 * (distanceInMiles - 3) : 15.0;

    let totalPrice =
      privateHire.carSelected.fuel * FUELPRICE +
      privateHire.carSelected.maintenance / NOOFJOBS +
      pricePerMile;

    let discountPrice = DISCOUNT * totalPrice;
    setPrivateHire({ ...privateHire, price: discountPrice.toFixed(2) });
  };

  const handleBooking = () => {
    if (userProfile) {
      setProcessBooking((prev) => !prev);
    } else {
      setSignUp((prev) => !prev);
    }
  };

  const handleCheckRoute = async () => {
    setPickError([]);
    const pickVal = pickupLocationRef.current.value;
    const dropVal = dropoffLocationRef.current.value;

    if (!pickVal || !dropVal) {
      let err = [];
      if (!pickVal) err.push({ id: "pickUpLocation" });
      if (!dropVal) err.push({ id: "dropOffLocation" });
      setPickError(err);
      return;
    }

    try {
      const directionsService = new window.google.maps.DirectionsService();
      const results = await directionsService.route({
        origin: pickVal,
        destination: dropVal,
        travelMode: window.google.maps.TravelMode.DRIVING,
      });

      setDirectionsResponse(results);
      setPrivateHire({
        ...privateHire,
        pickUpLocation: pickVal,
        dropOffLocation: dropVal,
        distance: results.routes[0].legs[0].distance.text,
        duration: results.routes[0].legs[0].duration.text,
      });
    } catch (error) {
      toast.error("Route not found. Please verify locations.");
    }
  };

  const handleClearRoute = () => {
    setDirectionsResponse(null);
    setPrivateHire({ ...privateHire, distance: "", duration: "", price: 0 });
    pickupLocationRef.current.value = "";
    dropoffLocationRef.current.value = "";
  };

  if (!isLoaded) return <div className="p-10 text-center">Loading...</div>;

  return (
    <div className="min-h-screen container mx-auto mt-5 px-4 pb-20">
      <div className="flex flex-col md:flex-row gap-8">
        {/* LEFT COLUMN: SCROLLABLE FORM */}
        <div className="w-full md:w-1/2 space-y-6">
          <div className="flex">
            <span className="border-gray-700 border-2 py-3 flex justify-center font-bold w-full">
              ACCOUNT
            </span>
            <span className="border-gray-700 border-2 py-3 border-l-0 bg-gray-700 text-yellow-500 flex justify-center font-bold w-full">
              PERSONAL
            </span>
          </div>

          {/* Location Picker */}
          <div className="bg-gray-200 p-6 rounded-lg">
            <h2 className="text-xl text-gray-500 mb-6 font-bold">WHERE TO</h2>
            <div className="space-y-4">
              <div className="bg-white border-gray-700 border-2 p-2 flex items-center">
                <FontAwesomeIcon
                  icon={faLocationDot}
                  className="mx-3 text-gray-400"
                />
                <div className="flex-1">
                  <label className="block text-[10px] text-gray-500 font-bold uppercase">
                    Pickup Location
                  </label>
                  <Autocomplete className="w-full">
                    <input
                      ref={pickupLocationRef}
                      className="w-full outline-none"
                      placeholder="Search pickup..."
                      onChange={handleOnChange}
                      name="pickUpLocation"
                    />
                  </Autocomplete>
                </div>
              </div>
              <div className="bg-white border-gray-700 border-2 p-2 flex items-center">
                <FontAwesomeIcon
                  icon={faLocationDot}
                  className="mx-3 text-gray-400"
                />
                <div className="flex-1">
                  <label className="block text-[10px] text-gray-500 font-bold uppercase">
                    Dropoff Location
                  </label>
                  <Autocomplete className="w-full">
                    <input
                      ref={dropoffLocationRef}
                      className="w-full outline-none"
                      placeholder="Search destination..."
                      onChange={handleOnChange}
                      name="dropOffLocation"
                    />
                  </Autocomplete>
                </div>
              </div>
            </div>
            <div className="flex mt-6 gap-2">
              <button
                onClick={handleCheckRoute}
                className="bg-yellow-500 font-bold px-6 py-2 hover:bg-yellow-600"
              >
                CHECK
              </button>
              <button
                onClick={handleCalculate}
                className="bg-gray-700 text-white font-bold px-6 py-2 hover:bg-black"
              >
                PRICE
              </button>
              <button
                onClick={handleClearRoute}
                className="bg-gray-400 text-white font-bold px-6 py-2"
              >
                CLEAR
              </button>
            </div>
          </div>

          {/* Hire Options */}
          <div className="bg-gray-200 p-6 rounded-lg">
            <h2 className="text-xl text-gray-500 mb-6 font-bold uppercase font-bold">
              Private Hire
            </h2>
            {PICKUPOPTIONS.fieldOne.map((item) => (
              <div
                key={item.id}
                className="bg-white border-gray-700 border-2 p-2 flex items-center mb-4"
              >
                <FontAwesomeIcon icon={faTaxi} className="mx-3 text-gray-400" />
                <div className="flex-1">
                  <label className="block text-[10px] text-gray-500 font-bold uppercase">
                    {item.label}
                  </label>
                  <SelectField
                    field={item}
                    value={privateHire}
                    options={item.options}
                    change={handleInputChange}
                  />
                </div>
              </div>
            ))}
            {PICKUPOPTIONS.fieldTwo.map((item) => (
              <div
                key={item.id}
                className="bg-white border-gray-700 border-2 p-2 flex items-center mb-4"
              >
                <FontAwesomeIcon
                  icon={faCarSide}
                  className="mx-3 text-gray-400"
                />
                <div className="flex-1">
                  <label className="block text-[10px] text-gray-500 font-bold uppercase">
                    {item.label}
                  </label>
                  <SelectField
                    field={item}
                    value={privateHire}
                    options={
                      PICKUPOPTIONS.vehicleTypes.find(
                        (v) => v.serviceType === privateHire.serviceType,
                      )?.typesAvailable || []
                    }
                    change={handleInputChange}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* CAR SELECTION LIST */}
          <div className="bg-gray-200 p-6 rounded-lg">
            <h2 className="text-xl text-gray-500 mb-6 font-bold">
              {CARSELECTIONCONSTANT.title}
            </h2>
            <div className="space-y-4">
              {PICKUPOPTIONS.vehicleTypes
                .find((v) => v.serviceType === privateHire.serviceType)
                ?.vehicles.find((v) => v.carType === privateHire.vehicleType)
                ?.available?.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => selectCar(item)}
                    className={`bg-white border-2 p-4 cursor-pointer transition-all ${privateHire.carSelected?.id === item.id ? "border-yellow-600 bg-yellow-50" : "border-gray-300 hover:border-yellow-400"}`}
                  >
                    <div className="flex gap-4">
                      <div className="w-1/3 bg-gray-100 flex items-center justify-center rounded">
                        <img
                          src={item.image}
                          alt={item.carType}
                          className="max-h-20 object-contain"
                        />
                      </div>
                      <div className="w-2/3">
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-bold text-gray-700">
                            {item.carType}
                          </span>
                          <div className="text-[12px] flex gap-2">
                            <span className="bg-gray-200 px-2 py-1 rounded">
                              <FontAwesomeIcon icon={faUsers} /> {item.seat}
                            </span>
                            <span className="bg-gray-200 px-2 py-1 rounded">
                              <FontAwesomeIcon icon={faSuitcase} />{" "}
                              {item.baggage}
                            </span>
                          </div>
                        </div>
                        <p className="text-[12px] text-gray-500 line-clamp-2">
                          {item.details}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>

          {/* Passenger Information */}
          <div className="bg-gray-200 p-6 rounded-lg">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl text-gray-500 font-bold uppercase">
                {PASSENGEROPTIONS.title}
              </h2>
              <span className="text-[10px] font-bold text-gray-600 cursor-pointer hover:underline">
                SIGN IN
              </span>
            </div>
            {PRIVATEHIREPASSENGERFIELD.map((item) => (
              <div
                key={item.id}
                className="bg-white border-gray-700 border-2 p-2 flex items-center mb-4"
              >
                <FontAwesomeIcon
                  icon={item.icon}
                  className="mx-3 text-gray-400"
                />
                <div className="flex-1">
                  <label className="block text-[10px] text-gray-500 font-bold uppercase">
                    {item.label}
                  </label>
                  <InputField
                    field={item}
                    value={privateHire}
                    change={handleInputChange}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT COLUMN: STICKY MAP & SUMMARY */}
        <div className="w-full md:w-1/2 md:sticky md:top-5 self-start space-y-6">
          <div className="w-full h-[300px] md:h-[400px] border-4 border-gray-700 rounded-lg overflow-hidden shadow-xl">
            <GoogleMap
              center={center}
              zoom={15}
              mapContainerStyle={{ width: "100%", height: "100%" }}
              options={{
                gestureHandling: "cooperative", // FIX: Scrolling logic
                zoomControl: true,
                streetViewControl: false,
                mapTypeControl: false,
                fullscreenControl: false,
              }}
            >
              {directionsResponse ? (
                <DirectionsRenderer directions={directionsResponse} />
              ) : (
                <Marker position={center} />
              )}
            </GoogleMap>
          </div>

          {/* Detailed Summary Card */}
          <div className="bg-gray-700 p-8 rounded-lg text-white shadow-2xl space-y-4">
            <div className="grid grid-cols-2 gap-4 border-b border-gray-600 pb-4">
              <div>
                <label className="text-[10px] text-gray-400 font-bold uppercase">
                  Pickup
                </label>
                <p className="text-sm truncate">
                  {privateHire.pickUpLocation || "---"}
                </p>
              </div>
              <div>
                <label className="text-[10px] text-gray-400 font-bold uppercase">
                  Dropoff
                </label>
                <p className="text-sm truncate">
                  {privateHire.dropOffLocation || "---"}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 border-b border-gray-600 pb-4">
              <div>
                <label className="text-[10px] text-gray-400 font-bold uppercase">
                  Distance
                </label>
                <p className="text-sm">{privateHire.distance || "---"}</p>
              </div>
              <div>
                <label className="text-[10px] text-gray-400 font-bold uppercase">
                  Duration
                </label>
                <p className="text-sm">{privateHire.duration || "---"}</p>
              </div>
            </div>

            <div className="flex justify-between items-center bg-gray-800 p-4 rounded border border-gray-600">
              <span className="font-bold text-gray-300">TOTAL CHARGE</span>
              <span className="text-2xl font-black text-yellow-500">
                GH₵ {privateHire.price || "0.00"}
              </span>
            </div>

            <button
              onClick={handleBooking}
              className="w-full bg-yellow-500 text-black font-black py-5 rounded shadow-lg hover:bg-yellow-400 transition-all transform active:scale-95"
            >
              BOOK NOW
            </button>
            <p className="text-[10px] text-center text-gray-400">
              By booking you agree to our{" "}
              <span className="text-yellow-500 underline">
                terms and conditions
              </span>
            </p>
          </div>
        </div>
      </div>

      {processBooking && (
        <CurtainPrompt data={privateHire} closeModalFunction={handleBooking} />
      )}
      {signUp && <CurtainPromptTwo closeModalFunction={setSignUp} />}
      <ToastContainer position="bottom-right" />
    </div>
  );
};

export default PrivateHire;
