import React from 'react'

const SelectInput = ({name, onChange, value, options, label}) => {
  return (
    <>
        <label htmlFor={name} className="text-left block text-gray-700 font-bold mb-2">{label}</label>
        < select
    type="text" 
    name={name}
    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight " 
    onChange={onChange}
    value={value}>
    {options.map((option) => (
        <option key={option.value} value={option.value}>{option.label}</option>
    ))}
    </select>
    </>
    
  )
}

export default SelectInput