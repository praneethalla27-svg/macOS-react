import React from 'react'
import { Rnd } from 'react-rnd'
import './Windowrnd.css'

const Windowrnd = ({children, windowName, windowState, setWindowState}) => {
  return (
   <Rnd default={{
    x: 20,
    y: 30,
    width: "35vw",
    height: "50vh",}}>
        
    <div className="window">
        <div className="wind-nav">
            <div className="dots">
                <div 
                    onClick={()=>{
                        setWindowState(state => ({...state,[windowName]:false}))
                    }}
                className="dot red"></div>
                <div className="dot yellow"></div>
                <div className="dot green"></div>
            </div>
            <div className="wind-nav-item">
                <p>praneethalla ~zsh</p>
            </div>
        </div>
        <div className="wind-cont">
            {children}
        </div>
    </div>
   </Rnd>
  )
}

export default Windowrnd