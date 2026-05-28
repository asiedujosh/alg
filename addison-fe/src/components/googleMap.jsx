import React from "react"

const GoogleMap = ({ width, height }) => {
  return (
    <iframe
      title="Google Map"
      width={width}
      height={height}
      frameBorder="0"
      style={{ border: 0 }}
      src={`https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d15882.719528400337!2d-0.25261745!3d5.6142025!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sgh!4v1714119751284!5m2!1sen!2sgh`}
      allowFullScreen
    />
  )
}

export default GoogleMap
