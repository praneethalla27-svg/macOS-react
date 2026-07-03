import React from 'react'
import Windowrnd from './Windowrnd'
import './Mail.css'


const Mail = ({windowName="mail", windowState={windowState}, setWindowState={setWindowState}}) => {
  return (
    <Windowrnd windowName={windowName} windowState={windowState} setWindowState={setWindowState} width="10vw">
        <div className="mail-wind">
            <a  href="mailto:sreepraneethalla@gmail.com">Email Me</a>
        </div>
    </Windowrnd>
  )
}

export default Mail