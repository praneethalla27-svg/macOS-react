import React, { useState } from 'react'
import Docker from './Components/Docker'
import Navbar from './Components/Navbar'
import './App.css'
import Githubwind from './Components/Windows/Githubwind'
import Note from './Components/Note'
import Pdf from './Components/Windows/Pdf'
import Calender from './Components/Windows/Calender'
import Apple from './Components/Windows/Apple'
import Mail from './Components/Windows/Mail'
import Console from './Components/Windows/Console'



const App = () => {

const [windowState, setWindowState] = useState({
  github:false,
  note:false,
  pdf:false,
  calender:false,
  apple:false,
  mail:false,
  console:false
})
  return (
    <main>
      <Navbar windowState={windowState} setWindowState={setWindowState} />
      <Docker windowState={windowState} setWindowState={setWindowState} />
      {windowState.github && <Githubwind windowName ="github" windowState={windowState} setWindowState={setWindowState} />}
      {windowState.note && <Note windowName="note" windowState={windowState} setWindowState={setWindowState} />}
      {windowState.pdf && <Pdf windowName="pdf" windowState={windowState} setWindowState={setWindowState} />}
      {windowState.calender && <Calender windowName="calender" windowState={windowState} setWindowState={setWindowState} />}
      {windowState.apple && <Apple windowName="apple" windowState={windowState} setWindowState={setWindowState} />}
      {windowState.mail && <Mail windowName="mail" windowState={windowState} setWindowState={setWindowState} />}
      {windowState.console && <Console windowName="console" windowState={windowState} setWindowState={setWindowState} />}
    </main>
  )
}

export default App