import { useEffect, useState } from 'react'

import Loader from 'react-loaders'

import WordCloud from './wordcloud'
import AnimatedLetters from '../AnimatedLetters'
import './index.scss'

const Skills = () => {
  const [letterClass, setLetterClass] = useState('text-animate')

  const skillsArray = 'Skills'.split('')

  useEffect(() => {
    const timer = setTimeout(() => {
      setLetterClass('text-animate-hover')
    }, 2000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <div className="container skills-page">
        <div className="text-zone">
          <h1>
            <AnimatedLetters
              letterClass={letterClass}
              strArray={skillsArray}
              idx={15}
            />
            <br />
          </h1>
        <p>
  I have a strong foundation in web development, with expertise in both 
  frontend and backend technologies. My skills include building scalable 
  applications, integrating APIs, and designing responsive user interfaces 
  to deliver seamless user experiences.
</p>
<p>
  My technical stack spans across JavaScript, React.js, Node.js, Express.js, 
  MongoDB, MySQL, and EJS, along with a solid understanding of cloud 
  deployment and version control using Git. I’m passionate about leveraging 
  these skills to build efficient, real-world solutions.
</p>

        </div>

        <div className="tagcloud-wrap">
          <WordCloud />
        </div>
      </div>

      <Loader type="pacman" />
    </>
  )
}

export default Skills
