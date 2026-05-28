const TextArea = ({ label, field, value, change }) => {
  const handleInputChange = (e) => {
    change(e.target.value, field.name)
  }

  return (
    <div className="mb-4">
      {label && <span className="text-gray-500 px-3">{field.label}</span>}
      <textarea
        className="appearance-none w-full px-3 py-2 text-gray-700 leading-tight focus:outline-none focus:shadow-outline "
        id={field.name}
        name={field.name}
        value={value[field.name]}
        onChange={handleInputChange}
        placeholder={field.placeholder}
        rows="4"
      ></textarea>
    </div>
  )
}

export default TextArea
