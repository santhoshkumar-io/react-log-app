import React from 'react'
import { useState } from 'react'
import TextInput from './Inputs/TextInput'
import SelectInput from './Inputs/SelectInput'
import TextAreaInput from './Inputs/TextAreaInput'
const NoteForm = ({notes, setNotes}) => {
    const [formCollapsed, setFormCollapsed] = useState(true)

    const [formData, setFormData] = useState({
        title: '',
        priority: 'medium',
        category: 'work',
        description: ''
    })
    const handleFormDataChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        })
    }
    const handleAddNote = (e) => {
        e.preventDefault();
        if (!formData.title || !formData.description || !formData.category || !formData.priority) {
            alert('Please fill in all fields');
            return;
        }

        const id = Date.now()
       const newNote = {id, ...formData}
       setNotes([...notes, newNote])
       setFormData({
        title: '',
        priority: 'medium',
        category: 'work',
        description: ''
       })
    }

  return (
    <>
    <button onClick={()=>(setFormCollapsed(!formCollapsed))} className='bg-purple-200 rounded text-purple-600 py-2 w-full border border-purple-600 hover:bg-purple-600 hover:text-gray-100 transition-colors transition duration-300'>
    {formCollapsed ? '+ Add Note ' : '- Hide Form'}</button>
    {formCollapsed && (
    <form  className="my-4 ">
    <div className="mb-4">    
    <TextInput 
    label={'Title'}
    name={'title'} 
    onChange={handleFormDataChange} 
    value={formData.title} 
    placeholder="Enter your note title" />
</div>
<div className="mb-4">
    <SelectInput
    label={'Priority'}
    name={'priority'}
    onChange={handleFormDataChange}
    value={formData.priority}
    options={[
        {value: 'low', label: 'Low'},
        {value: 'medium', label: 'Medium'},
        {value: 'high', label: 'High'},
    ]}
    />

</div>
<div className="mb-4">
    <SelectInput
    label={'Category'}
    name={'category'}
    onChange={handleFormDataChange}
    value={formData.category}
    options={[
        {value: 'work', label: 'Work'},
        {value: 'personal', label: 'Personal'},
        {value: 'other', label: 'Other'},
    ]}/>
</div>
<div className="mb-4">
    <TextAreaInput
    label={'Description'}
    name={'description'}
    onChange={handleFormDataChange}
    value={formData.description}
    />
</div>
<button type="submit" onClick={handleAddNote} className="bg-purple-600 rounded text-gray-100 py-2 w-full">Add Note</button>
</form>
)}

    </>
    
  )
}
export default NoteForm;