import React from 'react'
import Windowrnd from './Windowrnd'
import './Calender.css'

const Calender = ({windowName="calender", windowState={windowState}, setWindowState={setWindowState}}) => {
  return (
    <Windowrnd windowName={windowName} windowState={windowState} setWindowState={setWindowState}>
        <div className="calender-wind">
            <iframe src="https://calendar.google.com/calendar/embed?height=600&wkst=1&ctz=Asia%2FKolkata&showPrint=0&mode=MONTH&src=c3JlZXByYW5lZXRoYWxsYUBnbWFpbC5jb20&src=ZW4uaW5kaWFuI2hvbGlkYXlAZ3JvdXAudi5jYWxlbmRhci5nb29nbGUuY29t&color=%23039be5&color=%230b8043"></iframe>
        </div>
    </Windowrnd>
  )
}

export default Calender