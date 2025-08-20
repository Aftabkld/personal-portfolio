import { useEffect, useState } from 'react'

import { faBriefcase } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Loader from 'react-loaders'

import AnimatedLetters from '../AnimatedLetters'
import './index.scss'

const workExperience = [
  {
    id: 1,
    company: 'Taxtron Technologies pvt. Ltd',
    companyUrl: 'https://taxtrontechnologies.com/home.html',
    position: 'Node.js Developer',
    duration: 'June 2023 – Present',
    location: 'Lucknow, Uttar Pradesh (Remote)',
    achievements: [
      
'Built and maintained RESTful APIs using Node.js, Express.js, and MongoDB.',

'Developed a full-featured blog application using Node.js, Express, and EJS.',

'Worked on an e-commerce platform with authentication, product filters, cart system, and payment gateway.',

'Integrated JWT authentication and Socket.IO for real-time features in chat applications.',

'Collaborated with frontend teams using React.js to deliver responsive and scalable applications.'
    ]
  },
  {
    id: 2,
    company: 'Debox Global Cansultant Pvt. Ltd',
    companyUrl: 'https://www.deboxglobal.com/',
    position: 'React.js Developer',
    duration: 'Jan 2023 – June 2023',
    location: 'Noida, Uttar Pradesh',
    achievements: [
     ' Developed and maintained user-friendly UI components using React.js and JavaScript.',

      ' Built responsive pages with HTML, CSS, and Bootstrap for seamless cross-device experience.',

        'Integrated REST APIs to fetch and display dynamic travel data.',

'Implemented form validations and interactive features to improve user engagement.',

'Collaborated with the team to deliver modules on time and improve overall CRM workflow efficiency.',

'Gained hands-on experience in version control (Git/GitHub) and agile development practices.',
    ]
  }
]

const Experience = () => {
  const experienceArray = 'Experience'.split('')
  const [letterClass, setLetterClass] = useState('text-animate')

  useEffect(() => {
    const timer = setTimeout(() => {
      setLetterClass('text-animate-hover')
    }, 2000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <div className="container experience-page">
        <div className="text-zone">
          <h1>
            <AnimatedLetters
              letterClass={letterClass}
              strArray={experienceArray}
              idx={15}
            />
          </h1>
          <p>
            Experienced in developing CRM solutions and E-commerce platforms with a focus on scalable and user-centric applications.
          </p>
        </div>

        <div className="experience-container">
          <div className="timeline">
            {workExperience.map((job, index) => (
              <div key={job.id} className={`timeline-item ${index % 2 === 0 ? 'right' : 'right'}`}>
                <div className="timeline-marker">
                  <FontAwesomeIcon icon={faBriefcase} />
                </div>
                <div className="timeline-content">
                  <div className="job-header">
                    <h3 className="company-name">
                      <a href={job.companyUrl} target="_blank" rel="noreferrer">
                        {job.company}
                      </a>
                    </h3>
                    <h4 className="position">{job.position}</h4>
                    <div className="job-meta">
                      <span className="duration">{job.duration}</span>
                      <span className="location">{job.location}</span>
                    </div>
                  </div>
                  <ul className="achievements">
                    {job.achievements.map((achievement, idx) => (
                      <li key={idx}>{achievement}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Loader type="pacman" />
    </>
  )
}

export default Experience
