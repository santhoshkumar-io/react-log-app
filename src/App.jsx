import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import NoteForm from './components/NoteForm'
import NoteList from './components/NoteList'
function App() {
  const [notes, setNotes] = useState([])
  const deleteNote = (noteId) => {
    setNotes(notes.filter((note) => note.id !== noteId))
  }
  return (
    <div className='bg-gray-100 max-w-lg mx-auto rounded-lg mx-auto my-10 p-6 text-center text-gray-800 p-4'>
      <h1 className='text-3xl font-bold'>Note App</h1>
      <NoteForm notes={notes} setNotes={setNotes}/>
      <NoteList notes={notes} deleteNote={deleteNote}/>
    </div>
  )
}

export default App
