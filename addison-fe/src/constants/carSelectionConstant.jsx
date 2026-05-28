import standardTaxi from "../assets/image/transport/standardTaxi.png"
import vip from "../assets/image/transport/vip.jpg"
import chauffer from "../assets/image/transport/chauffer.png"
// import taxi4 from "../assets/image/taxi4"
// import taxi5 from "../assets/image/taxi5"
// import taxi6 from "../assets/image/taxi6"

export const CARSELECTIONCONSTANT = {
  title: "CHOOSE YOUR SERVICE",
  field: [
    {
      id: 1,
      carType: "Standard Taxi Services",
      details:
        "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
      image: standardTaxi,
      seat: 4,
      baggage: 2,
    },
    {
      id: 2,
      carType: "Private Car Services",
      details:
        "With our VIP Service (one color car) we organize a pick-up and drop off for your business or social journey, where standard taxis are prohibited and offer that corporate image",
      image: vip,
      seat: 5,
      baggage: 2,
    },
    {
      id: 3,
      carType: "Chauffeur Services",
      details:
        "Offering Chauffer Vehicles, you can book a VIP car for a minimum of 4 hours arrangement whether business or social. These vehicles range from Saloons, SUVs and buses depending on passenger capacity or luggage size including fuel and within Accra only",
      image: chauffer,
      seat: 6,
      baggage: 2,
    },
  ],
}

export const FUELPRICE = 14.84
export const NOOFJOBS = 10
export const DISCOUNT = 0.3
export const METERPERMILE = 0.62137
