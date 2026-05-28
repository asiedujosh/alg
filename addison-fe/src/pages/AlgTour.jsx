import React from "react"
import Tour from "../components/tour"
import backImage from "../assets/image/algTour.png"

const AlgTour = () => {
  let passageInfo = `“Ezcape 2 Convenience” is a very specific product offering tailored to promote local tourism, bundling service offerings of partner hotels with car rentals.
“Ezcape 2 Convenience” will have you chauffeured in a car of your choosing to and fro, to a partner hotel to experience luxurious recreational relief. 

Create your own memorable experience (Wedding Anniversary, Surprise party, Honeymoon etc.) 

`

  return (
    <>
      <Tour
        title={"EZCAPE 2 CONVENIENCE"}
        subTitle={"ALG EZCAPE 2 CONVENIENCE"}
        passage={passageInfo}
        backImg={backImage}
        bookText={"All year round."}
      />
    </>
  )
}

export default AlgTour
