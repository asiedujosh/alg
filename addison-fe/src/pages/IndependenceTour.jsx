import React from "react"
import CustomBanner from "../components/customBanner"
import Tour from "../components/tour"
import backImage from "../assets/image/independent.png"

const IndependenceTour = () => {
  let passageInfo = `Independence Square in Accra, Ghana, is a powerful symbol of the nation's journey to freedom. Notable for its Black Star Gate and Memorial Arch, the site commemorates Ghana's liberation from colonial rule.
Celebrating Ghana’s Independence every March 6th`

  return (
    <>
      <Tour
        title={"INDEPENDENCE TOUR"}
        subTitle={"GHANA INDEPENDENCE DAY"}
        passage={passageInfo}
        timer={"2025-3-4"}
        backImg={backImage}
        bookText={"Booking minimum group of 10"}
      />
    </>
  )
}

export default IndependenceTour
