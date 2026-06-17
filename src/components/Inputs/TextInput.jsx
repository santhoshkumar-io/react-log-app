import React from 'react'

const TextInput = ({name, onChange, value, placeholder, label}) => {
  return (
    <>
            <label htmlFor={name} className="text-left block text-gray-700 font-bold mb-2">{label}</label>
            <input 
    type="text" 
    name={name}
    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight " 
    onChange={onChange}
    value={value}
    placeholder={placeholder} />
    </>
    
  )
}

export default TextInput