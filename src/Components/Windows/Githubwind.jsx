import React from 'react'
import Windowrnd from './Windowrnd'
import githubData from '../../assets/Github.json'
import './Githubwind.css'

const GithubData = ({data}) =>{
    return (
        
        <div className="card">
                <img src={data.image}/>
            <h1>Title: {data.title}</h1>
            <p>Description: {data.description}</p>
            <div className="tags">
                {data.tags.map((tag) => {
                    return <span className="tag">{tag}</span>
                })}
            </div>
            <div className="links">
                <a href={data.repoLink} target="_blank">Repo</a>
                <a href={data.demoLink} target="_blank">Demo</a>
            </div>
        </div>
    )
}
const Githubwind = ({windowName="github", windowState={windowState} , setWindowState={setWindowState} }) => {
  return (
   <Windowrnd windowName={windowName} windowState={windowState} setWindowState={setWindowState}>
    <div className="cards">
        {githubData.map((project) => (
            <GithubData data={project}/>
        ))}
    </div>
   </Windowrnd>
  )
}

export default Githubwind