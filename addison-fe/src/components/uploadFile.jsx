import { useState } from "react"

const UploadFile = ({ change, imagePreview }) => {
  const [image, setImage] = useState(null)

  const handleImageUpload = (e) => {
    const selectedImage = e.target.files[0]
    if (selectedImage) {
      const reader = new FileReader()
      reader.onload = () => {
        //console.log(reader.result)
        change(reader.result, "imageUpload")
        setImage(reader.result)
      }
      reader.readAsDataURL(selectedImage)
    }
    //console.log(image)
    //change(image, "image_upload")
  }

  return (
    <div className="flex flex-col items-center p-4 bg-white shadow-md rounded-md">
      <div className="w-full">
        {!imagePreview ? (
          image ? (
            <img
              src={image}
              alt="Preview One"
              className="w-full h-auto rounded-md"
            />
          ) : (
            <div className="bg-gray-200 w-full h-40 rounded-md flex items-center justify-center">
              No Image
            </div>
          )
        ) : imagePreview ? (
          <img
            src={image ? image : imagePreview}
            alt="Preview Two"
            className="w-full h-auto rounded-md"
          />
        ) : (
          <div className="bg-gray-200 w-full h-40 rounded-md flex items-center justify-center">
            No Image
          </div>
        )}
      </div>

      <div className="flex w-full mt-4 items-center px-4">
        <input
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          className="hidden"
          id="image-upload"
        />
        <label
          htmlFor="image-upload"
          className="cursor-pointer bg-yellow-500 text-black p-2 rounded-md w-full text-center"
        >
          Upload Image of Ghana Card
        </label>
      </div>
    </div>
  )
}

export default UploadFile
