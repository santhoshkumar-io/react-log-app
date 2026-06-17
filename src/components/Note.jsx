import React from 'react'

const Note = ({note, deleteNote}) => {
  return (
    <div 
            className="text-left rounded p-4 mb-4 bg-white shadow-md border-l-6"
            style={{
                borderLeftColor: note.priority === 'low' ? 'green' : note.priority === 'medium' ? 'orange' : 'red'
            }}
            >
                <h3 className="text-lg font-bold">{note.title}</h3>
                <p className="text-sm text-gray-600"><strong>Priority:</strong> {note.priority}</p>
                <p className="text-sm text-gray-600"><strong>Category:</strong> {note.category}</p>
                <p className="mt-2 text-gray-600">{note.description}</p>
                <button onClick={()=>deleteNote(note.id)} className="text-red-500 hover:text-red-700 transition-colors transition duration-300 hover:underline w-full text-right">Delete</button>
            </div>
  )
}

export default Note