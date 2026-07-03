import React from 'react'
import Windowrnd from './Windowrnd'
import './Console.css'
import TerminalModule from 'react-console-emulator'

const Terminal = TerminalModule.default ?? TerminalModule

const line = (items) => items.join('\n')

const commands = {
  about: {
    description: 'Quick intro about me.',
    fn: () => line([
      'Praneeth Alla',
      'Full-stack developer building clean React interfaces, APIs, and portfolio-style web experiences.',
      'I care about performance, details, and making products feel smooth.'
    ])
  },
  whoami: {
    description: 'Show current profile.',
    fn: () => line([
      'user: praneethalla',
      'role: full-stack developer',
      'mode: building, learning, shipping'
    ])
  },
  skills: {
    description: 'List my technical skills.',
    fn: () => line([
      'Frontend: React.js, Next.js, TailwindCSS, Three.js',
      'Backend: Node.js, Express, PostgreSQL, MongoDB, Redis',
      'Tools: Git, Docker, AWS, Figma, Linux',
      'Languages: JavaScript, TypeScript, Python'
    ])
  },
  stack: {
    description: 'Show this portfolio stack.',
    fn: () => line([
      'React + Vite',
      'react-rnd window system',
      'react-console-emulator terminal',
      'CSS modules by component'
    ])
  },
  projects: {
    description: 'Show featured projects.',
    fn: () => line([
      'DevConnect - MERN developer social platform with auth, posts, and profiles.',
      'React Admin Dashboard - responsive analytics dashboard with charts and tables.',
      'Chat Application - real-time chat with private messaging and typing indicators.',
      'Expense Tracker - personal finance dashboard with analytics.',
      'Portfolio Website - desktop-style portfolio with draggable windows.'
    ])
  },
  experience: {
    description: 'Show experience highlights.',
    fn: () => line([
      'Senior Full-Stack Engineer, TechFlow Systems',
      '- Improved API latency with Redis caching',
      '- Worked on microservices architecture',
      '- Mentored junior developers',
      '',
      'Frontend Developer, PixelPerfect Studios',
      '- Built polished UI animations and responsive client pages'
    ])
  },
  education: {
    description: 'Show education.',
    fn: () => line([
      'B.Tech Information Technology',
      'Focused on software engineering, web development, and practical product building.'
    ])
  },
  achievements: {
    description: 'Show achievements.',
    fn: () => line([
      'Global AI Hackathon 2024 - Rank 1',
      'Project: EcoVision, computer vision waste segregation',
      'Google Code Jam 2023 - Top 500 Global'
    ])
  },
  contact: {
    description: 'Show contact information.',
    fn: () => line([
      'Email: sreepraneethalla@gmail.com',
      'GitHub: use the GitHub window in the dock',
      'Resume: use the PDF window in the dock'
    ])
  },
  status: {
    description: 'Show current status.',
    fn: () => line([
      'Status: Open to opportunities',
      'Location: Remote / Global',
      'Console: online'
    ])
  },
  ls: {
    description: 'List available portfolio sections.',
    fn: () => 'about  skills  projects  experience  education  achievements  contact  status'
  }
}

const Console = ({windowName="console", windowState={windowState}, setWindowState={setWindowState}}) => {
  return (
    <Windowrnd windowName={windowName} windowState={windowState} setWindowState={setWindowState}>
        <div className="console-wind">
          <Terminal
            commands={commands}
            welcomeMessage={line([
              'Welcome to Praneeth Alla\'s portfolio console.',
              'Type "help" to see commands, or try "skills", "projects", "contact".'
            ])}
            promptLabel={'praneethalla:~$'}
            className="portfolio-terminal"
            contentClassName="portfolio-terminal-content"
            inputAreaClassName="portfolio-terminal-input-area"
            promptLabelClassName="portfolio-terminal-prompt"
            inputClassName="portfolio-terminal-input"
            style={{ minHeight: '100%', maxHeight: '100%' }}
            contentStyle={{ minHeight: '100%', maxHeight: '100%' }}
            inputStyle={{ flex: 1 }}
          />
        </div>
    </Windowrnd>
  )
}

export default Console
