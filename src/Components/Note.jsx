import React, { useEffect, useState } from 'react'
import './Note.css'
import notesurl from '../assets/note.txt'
import ReactMarkdown from 'react-markdown'
import Windowrnd from './Windows/Windowrnd'
import axios from 'axios'
import SyntaxHighlighter from 'react-syntax-highlighter'
import { dracula } from 'react-syntax-highlighter/dist/esm/styles/hljs'


const Note = ({windowName="note", windowState={windowState}, setWindowState={setWindowState}}) => {
  const [notes, setNotes] = useState('')

  useEffect(() => {
    axios.get(notesurl)
      .then((res) => setNotes(res.data))
      .catch((err) => console.log(err))
  }, [])

  return (
    <Windowrnd windowName={windowName} windowState={windowState} setWindowState={setWindowState}>
        <div className="note-wind markdown">
            <SyntaxHighlighter language="typescript" style={dracula}>
                {notes}
            </SyntaxHighlighter>
        </div>
    </Windowrnd>
        
  )
}
export default Note
