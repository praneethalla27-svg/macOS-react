import React from 'react'
import Windowrnd from './Windowrnd'
import './Apple.css'

const Apple = ({windowName="apple", windowState={windowState}, setWindowState={setWindowState}}) => {
  return (
    <Windowrnd windowName={windowName} windowState={windowState} setWindowState={setWindowState} width="10vw">
        <div className="apple-wind">
            <iframe allow="autoplay *; encrypted-media *;" frameborder="0" sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-storage-access-by-user-activation allow-top-navigation-by-user-activation" src="https://embed.music.apple.com/in/playlist/all-the-time/pl.u-MDAWkgguA05Dvze"></iframe>
        </div>
    </Windowrnd>
  )
}

export default Apple