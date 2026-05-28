import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
  faUser,
  faPhone,
  faUsers,
  faCalendarDays,
} from "@fortawesome/free-solid-svg-icons"

export const PASSENGEROPTIONS = {
  title: "PASSENGER DETAILS",
  field: [
    {
      name: "passengerName",
      label: "NAME",
      type: "text",
      placeholder: "Enter Name",
    },
  ],
  field2: [
    {
      name: "passengerEmail",
      label: "EMAIL",
      type: "text",
      placeholder: "Enter Email",
    },
    {
      name: "passengerNumber",
      label: "MOBILE NUMBER",
      type: "text",
      placeholder: "Enter Phone Number",
    },
  ],
}

export const PRIVATEHIREPASSENGERFIELD = [
  {
    name: "name",
    label: "NAME",
    type: "text",
    placeholder: "Enter contact name",
    icon: faUser,
  },
  {
    name: "phoneNo",
    label: "PHONE NO",
    type: "text",
    placeholder: "Enter phone number",
    icon: faPhone,
  },
  {
    name: "noOfPassengers",
    label: "NUMBER OF PASSENGERS",
    type: "number",
    placeholder: "No Of Passengers",
    icon: faUsers,
  },
  {
    name: "duration",
    label: "DURATION (DAY)",
    type: "number",
    placeholder: "Duration",
    icon: faCalendarDays,
  },
  {
    name: "startDate",
    label: "START DATE",
    type: "date",
    placeholder: "Start Date",
  },
  {
    name: "pickUpTime",
    label: "PICK UP TIME",
    type: "time",
    placeholder: "Pick up time",
  },
]
