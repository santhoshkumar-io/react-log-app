import React from 'react'
import Note from './Note'

const NoteList = ({notes, deleteNote}) => {
    if(notes.length == 0){
        return <p className="text-gray-600">No notes found</p>
    }
  return (
    <div className='my-4'>
        

        {notes.map((note) => (
            <Note key={note.id} note={note} deleteNote={deleteNote}/>
        ))}

    </div>

    )}
export default NoteList