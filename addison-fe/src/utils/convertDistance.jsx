const convertDistance = (distanceStr) => {
  // Remove the "km" part and trim any whitespace
  const numericPart = distanceStr.replace("km", "").trim()

  // Parse the numeric part as a float
  const distance = parseFloat(numericPart)

  // Return the distance
  return distance
}

export default convertDistance
