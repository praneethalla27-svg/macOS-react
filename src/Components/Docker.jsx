import React from 'react'
import './Docker.css'
import { github } from 'react-syntax-highlighter/dist/esm/styles/hljs'

const Docker = ({windowState,setWindowState}) => {
  return (
    <footer className="dock">
        <div
          onClick={() => {setWindowState(state => ({...state,github:true}))}}
        className="icon github"><img src="/icons/github-svgrepo-com.svg" alt="" /></div>
        <div
          onClick={() => {setWindowState(state => ({...state,note:true}))}}
          className="icon note"><img src="/icons/note-sticky-svgrepo-com.svg" alt="" /></div>
        <div
          onClick={() => {setWindowState(state => ({...state,pdf:true}))}}
          className="icon pdf"><img src="/icons/pdf-svgrepo-com.svg" alt="" /></div>
        <div
          onClick={() => {setWindowState(state => ({...state,calender:true}))}}
          className="icon calender"><img src="/icons/calender-svgrepo-com.svg" alt="" /></div>
        <div
          onClick={() => {setWindowState(state => ({...state,mail:true}))}}
          className="icon mail"><img src="/icons/mail-open-minus-svgrepo-com.svg" alt="" /></div>
        <div
          onClick={() => {setWindowState(state => ({...state,apple:true}))}}
          className="icon spotify"><img src="/icons/spotify-color-svgrepo-com.svg" alt="" /></div>
        <div
          onClick={() => {setWindowState(state => ({...state,link:true}))}}
          className="icon link"><img src="/icons/link-svgrepo-com.svg" alt="" /></div>
        <div
          onClick={() => {setWindowState(state => ({...state,console:true}))}}
          className="icon terminal"><img src="/icons/terminal-svgrepo-com.svg" alt="" /></div>


    </footer>
  )
}

export default Docker


