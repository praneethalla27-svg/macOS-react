import React from 'react'
import './navbar.css'
import DateTime from './DateTime'

const Navbar = () => {
  return (
    <nav className="navbar">
        <div className="nav-left">
            <div className="nav-icon">
                <img src="icons/apple.png" alt="" />
            </div>
            <div className="nav-items">
                <p>File</p>
            </div>
             <div className="nav-items">
                <p>Window</p>
            </div>
             <div className="nav-items">
                <p>Terminal</p>
            </div>
        </div>
        <div className="nav-right">
            <div className="nav-icon">
                <img src="icons/wifi.png" alt="" />
            </div>
            <div className="nav-items">
                <DateTime />
            </div>
        </div>
    </nav>
  )
}

export default Navbar