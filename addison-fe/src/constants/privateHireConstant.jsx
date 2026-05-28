import standardTaxi from "../assets/image/transport/standardTaxi.png"

export const PICKUPOPTIONS = {
  title: "PRIVATE HIRE",
  fieldOne: [
    {
      name: "serviceType",
      label: "SERVICE TYPE",
      type: "select",
      options: [
        "Enter Location",
        "Pick & Drop (P/D)",
        "As Directed (A/D)",
        "Wait & Return (W/R)",
        "Airport Transfer (A/T)",
      ],
      icon: "",
      below: "EDIT ADDRESS",
    },
  ],
  fieldTwo: [
    {
      name: "vehicleType",
      label: "VEHICLE TYPE",
      type: "select",
      options: [
        "Enter Vehicle Type",
        "Pick & Drop (P/D)",
        "As Directed (A/D)",
        "Wait & Return (W/R)",
        "Airport Transfer (A/T)",
      ],
      icon: "",
      below: "EDIT ADDRESS",
    },
  ],

  vehicleTypes: [
    {
      serviceType: "Pick & Drop (P/D)",
      typesAvailable: [
        "ECONOMY(ECO)",
        "STANDARD SALOON(SSN)",
        "EXECUTIVE SALOON (ESN)",
        "LUXURY SALOON(LSN)",
        "STANDARD SUV(SSV)",
        "EXECUTIVE SUV (ESV)",
        "MINI SUV (MSV)",
        "LUXURY SUV (LSV)",
        "SMALL BUS (SB)",
        "MEDIUM BUS (MB)",
        "COACH BUS (CB)",
      ],
      vehicles: [
        {
          id: 1,
          carType: "ECONOMY(ECO)",
          available: [
            {
              id: 1,
              carType: "KIA MORNING",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
              fuel: 35,
              maintenance: 100,
            },
            {
              id: 2,
              carType: "HYUNDAI I10",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
              fuel: 35,
              maintenance: 150,
            },
            {
              id: 3,
              carType: "CHEVEROLET SPARK",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
              fuel: 38,
              maintenance: 120,
            },
          ],
        },
        {
          id: 2,
          carType: "STANDARD SALOON(SSN)",
          available: [
            {
              id: 1,
              carType: "TOYOTA",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 2,
              carType: "COROLLA",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 3,
              carType: "HYUNDAI",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 4,
              carType: "ELANTRA",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 5,
              carType: "CHEVE",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 6,
              carType: "CRUZE",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 7,
              carType: "NISSAN",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 8,
              carType: "SENTRA",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 9,
              carType: "KIA",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 10,
              carType: "RIO",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 10,
              carType: "HYUNDAI",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 10,
              carType: "ACCENT",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
          ],
        },
        {
          id: 3,
          carType: "EXECUTIVE SALOON (ESN)",
          available: [
            {
              id: 1,
              carType: "TOYOTA",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 2,
              carType: "CAMRY",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 3,
              carType: "TOYOTA AVALON",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 4,
              carType: "HYUNDAI SONATA",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
          ],
        },
        {
          id: 4,
          carType: "LUXURY SALOON(LSN)",
          available: [
            {
              id: 1,
              carType: "TOYOTA",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 2,
              carType: "CAMRY",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 3,
              carType: "TOYOTA AVALON",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 4,
              carType: "HYUNDAI SONATA",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
          ],
        },
        {
          id: 5,
          carType: "STANDARD SUV(SSV)",
          available: [
            {
              id: 1,
              carType: "MITSUBISHI PAJERO",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 2,
              carType: "TOYOTA HIGHLANDER",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 3,
              carType: "NISSAN PATHFINDER",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 4,
              carType: "MITSUBISHI OUTLANDER",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
          ],
        },
        {
          id: 6,
          carType: "EXECUTIVE SUV(ESV)",
          available: [
            {
              id: 1,
              carType: "TOYOTA",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 2,
              carType: "LANDCRUISER PRADO",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 3,
              carType: "LEXUS L8",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 4,
              carType: "CADILLAC",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
          ],
        },
        {
          id: 7,
          carType: "MINI SUV(ESV)",
          available: [
            {
              id: 1,
              carType: "HONDA CRV",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 2,
              carType: "HYUNDAI SANTAFE",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 3,
              carType: "HYUNDAI CRETA",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 4,
              carType: "HYUNDAI TUCSON",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 5,
              carType: "HONDA PILOT",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
          ],
        },
        {
          id: 8,
          carType: "LUXURY SUV(LSV)",
          available: [
            {
              id: 1,
              carType: "LANDCRUISER V8",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 2,
              carType: "RANGE ROVER",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 3,
              carType: "MERCEDES BENZ",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 4,
              carType: "AMG GLE",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 5,
              carType: "BMW X5",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
          ],
        },
        {
          id: 9,
          carType: "SMALL BUS (SB)",
          available: [
            {
              id: 1,
              carType: "HYUNDAI H1",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 2,
              carType: "TOYOTA HIACE",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 3,
              carType: "FORD PASSENGER VAN",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
          ],
        },
        {
          id: 9,
          carType: "MEDIUM BUS (MB)",
          available: [
            {
              id: 1,
              carType: "TOYOTA COASTER",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 2,
              carType: "HYUNDAI COUNTY",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
          ],
        },
        {
          id: 10,
          carType: "COACH BUS (CB)",
          available: [
            {
              id: 1,
              carType: "KIA GRANBIRD",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 2,
              carType: "YUTONG COACH BUS",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
          ],
        },
      ],
    },

    {
      serviceType: "As Directed (A/D)",
      typesAvailable: [
        "ECONOMY(ECO1)",
        "STANDARD SALOON(SSN)",
        "EXECUTIVE SALOON (ESN)",
        "LUXURY SALOON(LSN)",
        "STANDARD SUV(SSV)",
        "EXECUTIVE SUV (ESV)",
        "MINI SUV (MSV)",
        "LUXURY SUV (LSV)",
        "SMALL BUS (SB)",
        "MEDIUM BUS (MB)",
        "COACH BUS (CB)",
      ],
      vehicles: [
        {
          id: 1,
          carType: "ECONOMY(ECO)",
          available: [
            {
              id: 1,
              carType: "KIA MORNING",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 2,
              carType: "HYUNDAI 110",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 3,
              carType: "CHEVEROLET",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 4,
              carType: "SPARK",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
          ],
        },
        {
          id: 2,
          carType: "STANDARD SALOON(SSN)",
          available: [
            {
              id: 1,
              carType: "TOYOTA",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 2,
              carType: "COROLLA",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 3,
              carType: "HYUNDAI",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 4,
              carType: "ELANTRA",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 5,
              carType: "CHEVE",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 6,
              carType: "CRUZE",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 7,
              carType: "NISSAN",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 8,
              carType: "SENTRA",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 9,
              carType: "KIA",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 10,
              carType: "RIO",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 10,
              carType: "HYUNDAI",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 10,
              carType: "ACCENT",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
          ],
        },
        {
          id: 3,
          carType: "EXECUTIVE SALOON (ESN)",
          available: [
            {
              id: 1,
              carType: "TOYOTA",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 2,
              carType: "CAMRY",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 3,
              carType: "TOYOTA AVALON",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 4,
              carType: "HYUNDAI SONATA",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
          ],
        },
        {
          id: 4,
          carType: "LUXURY SALOON(LSN)",
          available: [
            {
              id: 1,
              carType: "TOYOTA",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 2,
              carType: "CAMRY",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 3,
              carType: "TOYOTA AVALON",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 4,
              carType: "HYUNDAI SONATA",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
          ],
        },
        {
          id: 5,
          carType: "STANDARD SUV(SSV)",
          available: [
            {
              id: 1,
              carType: "MITSUBISHI PAJERO",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 2,
              carType: "TOYOTA HIGHLANDER",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 3,
              carType: "NISSAN PATHFINDER",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 4,
              carType: "MITSUBISHI OUTLANDER",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
          ],
        },
        {
          id: 6,
          carType: "EXECUTIVE SUV(ESV)",
          available: [
            {
              id: 1,
              carType: "TOYOTA",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 2,
              carType: "LANDCRUISER PRADO",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 3,
              carType: "LEXUS L8",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 4,
              carType: "CADILLAC",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
          ],
        },
        {
          id: 7,
          carType: "MINI SUV(ESV)",
          available: [
            {
              id: 1,
              carType: "HONDA CRV",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 2,
              carType: "HYUNDAI SANTAFE",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 3,
              carType: "HYUNDAI CRETA",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 4,
              carType: "HYUNDAI TUCSON",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 5,
              carType: "HONDA PILOT",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
          ],
        },
        {
          id: 8,
          carType: "LUXURY SUV(LSV)",
          available: [
            {
              id: 1,
              carType: "LANDCRUISER V8",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 2,
              carType: "RANGE ROVER",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 3,
              carType: "MERCEDES BENZ",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 4,
              carType: "AMG GLE",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 5,
              carType: "BMW X5",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
          ],
        },
        {
          id: 9,
          carType: "SMALL BUS (SB)",
          available: [
            {
              id: 1,
              carType: "HYUNDAI H1",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 2,
              carType: "TOYOTA HIACE",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 3,
              carType: "FORD PASSENGER VAN",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
          ],
        },
        {
          id: 9,
          carType: "MEDIUM BUS (MB)",
          available: [
            {
              id: 1,
              carType: "TOYOTA COASTER",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 2,
              carType: "HYUNDAI COUNTY",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
          ],
        },
        {
          id: 10,
          carType: "COACH BUS (CB)",
          available: [
            {
              id: 1,
              carType: "KIA GRANBIRD",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 2,
              carType: "YUTONG COACH BUS",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
          ],
        },
      ],
    },

    {
      serviceType: "Wait & Return (W/R)",
      typesAvailable: [
        "ECONOMY(ECO)",
        "STANDARD SALOON(SSN)",
        "EXECUTIVE SALOON (ESN)",
        "LUXURY SALOON(LSN)",
        "STANDARD SUV(SSV)",
        "EXECUTIVE SUV (ESV)",
        "MINI SUV (MSV)",
        "LUXURY SUV (LSV)",
        "SMALL BUS (SB)",
        "MEDIUM BUS (MB)",
        "COACH BUS (CB)",
      ],
      vehicles: [
        {
          id: 1,
          carType: "ECONOMY(ECO)",
          available: [
            {
              id: 1,
              carType: "KIA MORNING",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 2,
              carType: "HYUNDAI 110",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 3,
              carType: "CHEVEROLET",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 4,
              carType: "SPARK",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
          ],
        },
        {
          id: 2,
          carType: "STANDARD SALOON(SSN)",
          available: [
            {
              id: 1,
              carType: "TOYOTA",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 2,
              carType: "COROLLA",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 3,
              carType: "HYUNDAI",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 4,
              carType: "ELANTRA",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 5,
              carType: "CHEVE",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 6,
              carType: "CRUZE",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 7,
              carType: "NISSAN",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 8,
              carType: "SENTRA",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 9,
              carType: "KIA",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 10,
              carType: "RIO",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 10,
              carType: "HYUNDAI",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 10,
              carType: "ACCENT",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
          ],
        },
        {
          id: 3,
          carType: "EXECUTIVE SALOON (ESN)",
          available: [
            {
              id: 1,
              carType: "TOYOTA",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 2,
              carType: "CAMRY",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 3,
              carType: "TOYOTA AVALON",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 4,
              carType: "HYUNDAI SONATA",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
          ],
        },
        {
          id: 4,
          carType: "LUXURY SALOON(LSN)",
          available: [
            {
              id: 1,
              carType: "TOYOTA",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 2,
              carType: "CAMRY",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 3,
              carType: "TOYOTA AVALON",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 4,
              carType: "HYUNDAI SONATA",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
          ],
        },
        {
          id: 5,
          carType: "STANDARD SUV(SSV)",
          available: [
            {
              id: 1,
              carType: "MITSUBISHI PAJERO",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 2,
              carType: "TOYOTA HIGHLANDER",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 3,
              carType: "NISSAN PATHFINDER",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 4,
              carType: "MITSUBISHI OUTLANDER",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
          ],
        },
        {
          id: 6,
          carType: "EXECUTIVE SUV(ESV)",
          available: [
            {
              id: 1,
              carType: "TOYOTA",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 2,
              carType: "LANDCRUISER PRADO",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 3,
              carType: "LEXUS L8",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 4,
              carType: "CADILLAC",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
          ],
        },
        {
          id: 7,
          carType: "MINI SUV(ESV)",
          available: [
            {
              id: 1,
              carType: "HONDA CRV",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 2,
              carType: "HYUNDAI SANTAFE",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 3,
              carType: "HYUNDAI CRETA",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 4,
              carType: "HYUNDAI TUCSON",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 5,
              carType: "HONDA PILOT",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
          ],
        },
        {
          id: 8,
          carType: "LUXURY SUV(LSV)",
          available: [
            {
              id: 1,
              carType: "LANDCRUISER V8",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 2,
              carType: "RANGE ROVER",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 3,
              carType: "MERCEDES BENZ",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 4,
              carType: "AMG GLE",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 5,
              carType: "BMW X5",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
          ],
        },
        {
          id: 9,
          carType: "SMALL BUS (SB)",
          available: [
            {
              id: 1,
              carType: "HYUNDAI H1",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 2,
              carType: "TOYOTA HIACE",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 3,
              carType: "FORD PASSENGER VAN",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
          ],
        },
        {
          id: 9,
          carType: "MEDIUM BUS (MB)",
          available: [
            {
              id: 1,
              carType: "TOYOTA COASTER",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 2,
              carType: "HYUNDAI COUNTY",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
          ],
        },
        {
          id: 10,
          carType: "COACH BUS (CB)",
          available: [
            {
              id: 1,
              carType: "KIA GRANBIRD",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 2,
              carType: "YUTONG COACH BUS",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
          ],
        },
      ],
    },

    {
      serviceType: "Airport Transfer (A/T)",
      typesAvailable: [
        "ECONOMY(ECO)",
        "STANDARD SALOON(SSN)",
        "EXECUTIVE SALOON (ESN)",
        "LUXURY SALOON(LSN)",
        "STANDARD SUV(SSV)",
        "EXECUTIVE SUV (ESV)",
        "MINI SUV (MSV)",
        "LUXURY SUV (LSV)",
        "SMALL BUS (SB)",
        "MEDIUM BUS (MB)",
        "COACH BUS (CB)",
      ],
      vehicles: [
        {
          id: 1,
          carType: "ECONOMY(ECO)",
          available: [
            {
              id: 1,
              carType: "KIA MORNING",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 2,
              carType: "HYUNDAI 110",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 3,
              carType: "CHEVEROLET",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 4,
              carType: "SPARK",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
          ],
        },
        {
          id: 2,
          carType: "STANDARD SALOON(SSN)",
          available: [
            {
              id: 1,
              carType: "TOYOTA",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 2,
              carType: "COROLLA",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 3,
              carType: "HYUNDAI",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 4,
              carType: "ELANTRA",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 5,
              carType: "CHEVE",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 6,
              carType: "CRUZE",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 7,
              carType: "NISSAN",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 8,
              carType: "SENTRA",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 9,
              carType: "KIA",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 10,
              carType: "RIO",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 10,
              carType: "HYUNDAI",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 10,
              carType: "ACCENT",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
          ],
        },
        {
          id: 3,
          carType: "EXECUTIVE SALOON (ESN)",
          available: [
            {
              id: 1,
              carType: "TOYOTA",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 2,
              carType: "CAMRY",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 3,
              carType: "TOYOTA AVALON",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 4,
              carType: "HYUNDAI SONATA",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
          ],
        },
        {
          id: 4,
          carType: "LUXURY SALOON(LSN)",
          available: [
            {
              id: 1,
              carType: "TOYOTA",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 2,
              carType: "CAMRY",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 3,
              carType: "TOYOTA AVALON",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 4,
              carType: "HYUNDAI SONATA",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
          ],
        },
        {
          id: 5,
          carType: "STANDARD SUV(SSV)",
          available: [
            {
              id: 1,
              carType: "MITSUBISHI PAJERO",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 2,
              carType: "TOYOTA HIGHLANDER",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 3,
              carType: "NISSAN PATHFINDER",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 4,
              carType: "MITSUBISHI OUTLANDER",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
          ],
        },
        {
          id: 6,
          carType: "EXECUTIVE SUV(ESV)",
          available: [
            {
              id: 1,
              carType: "TOYOTA",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 2,
              carType: "LANDCRUISER PRADO",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 3,
              carType: "LEXUS L8",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 4,
              carType: "CADILLAC",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
          ],
        },
        {
          id: 7,
          carType: "MINI SUV(ESV)",
          available: [
            {
              id: 1,
              carType: "HONDA CRV",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 2,
              carType: "HYUNDAI SANTAFE",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 3,
              carType: "HYUNDAI CRETA",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 4,
              carType: "HYUNDAI TUCSON",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 5,
              carType: "HONDA PILOT",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
          ],
        },
        {
          id: 8,
          carType: "LUXURY SUV(LSV)",
          available: [
            {
              id: 1,
              carType: "LANDCRUISER V8",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 2,
              carType: "RANGE ROVER",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 3,
              carType: "MERCEDES BENZ",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 4,
              carType: "AMG GLE",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 5,
              carType: "BMW X5",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
          ],
        },
        {
          id: 9,
          carType: "SMALL BUS (SB)",
          available: [
            {
              id: 1,
              carType: "HYUNDAI H1",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 2,
              carType: "TOYOTA HIACE",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 3,
              carType: "FORD PASSENGER VAN",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
          ],
        },
        {
          id: 9,
          carType: "MEDIUM BUS (MB)",
          available: [
            {
              id: 1,
              carType: "TOYOTA COASTER",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 2,
              carType: "HYUNDAI COUNTY",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
          ],
        },
        {
          id: 10,
          carType: "COACH BUS (CB)",
          available: [
            {
              id: 1,
              carType: "KIA GRANBIRD",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
            {
              id: 2,
              carType: "YUTONG COACH BUS",
              details:
                "Via a pre-booking service, our Standard Taxi Service (with or without AC) with drivers out in the field aims at providing a reliable, secured and affordable service to our customers. All our drivers are background checked and smartly presented as well. These vehicles are prohibited from entering certain official places.",
              image: standardTaxi,
              seat: 4,
              baggage: 2,
              price: 10,
            },
          ],
        },
      ],
    },
  ],
}
