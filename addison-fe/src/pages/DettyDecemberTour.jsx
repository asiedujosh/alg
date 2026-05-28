import React from "react"
import Tour from "../components/tour"
import backImage from "../assets/image/dettyDec.png"

const DettyDecemberTour = () => {
  let passageInfo = `Detty December in Ghana a festive period filled with celebration of music, local food, continental dishes with cultural activities, live concerts and entertainment. Celebrated with people across the diaspora coming back to their ancestral homes.
Come and enjoy the experience!`

  return (
    <>
      <Tour
        title={"DETTY DECEMBER"}
        subTitle={"GHANA DETTY DECEMBER"}
        passage={passageInfo}
        timer={"2024-12-26"}
        backImg={backImage}
        bookText={"Booking minimum group of 10"}
      />
    </>
  )
}

export default DettyDecemberTour
