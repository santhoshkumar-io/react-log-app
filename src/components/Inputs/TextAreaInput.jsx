import React from 'react'

const TextAreaInput = ({name, onChange, value}) => {
  return (
    <>
            <label htmlFor="description" className="text-left block text-gray-700 font-bold mb-2">Description</label>
            < textarea
    type="text" 
    name={name}
    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight " 
    onChange={onChange}
    value={value}/>
    </>
    
  )
}

export default TextAreaInput