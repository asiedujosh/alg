import React from "react"
import Tour from "../components/tour"
import backImage from "../assets/image/charlewoteBg.png"

const ChalewoteTour = () => {
  let passageInfo = `The Chale Wote Art Festival celebration of arts and culture with seminars and exhibitions every August in the historic and capital city of Accra, Ghana in a small town called James Town.
Come and create your own experience!`

  return (
    <>
      <Tour
        title={"CHALE WOTE STREET ART FESTIVAL"}
        subTitle={"GHANA CHALE WOTE STREET ART FESTIVAL"}
        passage={passageInfo}
        timer={"2024-8-4"}
        backImg={backImage}
        bookText={"Booking minimum group of 10"}
      />
    </>
  )
}

export default ChalewoteTour
