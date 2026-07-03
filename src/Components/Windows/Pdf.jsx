import React from 'react'
import Windowrnd from './Windowrnd'
import Resume from '../../assets/PRANEETH ALLA.pdf'
import './Pdf.css'

const Pdf = ({windowName="pdf", windowState={windowState}, setWindowState={setWindowState}}) => {
  return (
    <Windowrnd windowName={windowName} windowState={windowState} setWindowState={setWindowState}>
        <div className="resume-wind">
            <iframe src={`${Resume}#zoom=page-width`} />
        </div>
        

    </Windowrnd>
  )
}

export default Pdf
