const InputField = ({ field, value, change, label }) => {
  const handleInputChange = (e) => {
    change(e.target.value, field.name)
  }

  return (
    <>
      <div className="flex mb-4 w-full">
        {label && (
          <label
            className="block text-gray-700 text-sm font-bold"
            htmlFor={field.name}
          >
            {field.label}
          </label>
        )}
        <input
          className="appearance-none flex w-full px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          type={field.type}
          id={field.name}
          name={field.name}
          value={value[field.name]}
          onChange={handleInputChange}
          placeholder={field.placeholder}
        />
      </div>
      {/* <p className="text-red-600 text-sm">*Pick Up location is required</p> */}
    </>
  )
}

export default InputField
