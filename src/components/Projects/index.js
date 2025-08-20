import { useEffect, useState } from 'react'

import { faCode, faCodeBranch, faExternalLinkAlt } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Loader from 'react-loaders'

import AnimatedLetters from '../AnimatedLetters'
import './index.scss'

// Projects data - easily scalable for future additions
const projects = [
  {
    id: 1,
    title: 'E-commerce Platform',
    description: 'Built a responsive e-commerce platform with product catalog, cart, secure JWT authentication, admin dashboard, and payment integration using the MERN stack.',
    technologies: ['Node.js', 'MongoDB', 'Tailwind', 'Claudinary', 'Express.js', 'React.js','JWT'],
    category: 'Full Stack Development',
    status: 'Completed',
    year: '2025',
    company: 'Taxtron Technologies pvt ltd',
    features: [
      'User authentication with JWT (login/register).',

     'Product catalog with categories & search.',

     'Shopping cart and checkout flow.',

     'Admin dashboard for product & order management.',

   'Payment integration (Stripe/Razorpay).',

'Responsive UI with React + Tailwind/Bootstrap.'
    ],
    images: [], // Provision for multiple images
    githubUrl: null, // Private project
    liveUrl: null, // Private project
    isPrivate: true
  },
  {
    id: 2,
    title: 'Travell CRM',
    description: 'Built a responsive Travel CRM frontend using React.js with features like lead management, booking workflows, and customer dashboards, ensuring smooth API integration.',
    technologies: ['JavaScript', 'React', 'Performance API','Axios', 'Redux', 'Costom CSS','BootStrap',],
    category: 'Frontend Development',
    status: 'Completed',
    year: '2023',
    company: 'Debox Global Consultant Pvt. Ltd',
    features: [
      'Responsive UI for managing leads, customers, and bookings.',

'Integrated forms and dashboards for seamless customer interaction.',

'Smooth API integration for real-time data updates.',

'Optimized navigation and user-friendly workflows for travel agents.'
    ],
    images: [],
    githubUrl: null,
    liveUrl: null,
    isPrivate: true
  },


 

  
  {
    id: 3,
    title: 'Blog Application',
    description: 'Built the backend of a Blog Application using Node.js, Express.js, and EJS for dynamic templating. Implemented CRUD APIs with MongoDB and secured user authentication using JWT.',
    technologies: ['Node.js', 'Express.js', 'EJS', 'MongoDB', 'JWT', 'Multer'],
    category: 'Backend Development',
    status: 'Completed',
    year: '2024',
    company: 'Personal',
    features: [
      'User authentication and authorization with JWT',
      'CRUD operations for posts (create, read, update, delete)',
      'Dynamic rendering with EJS templates',
      'MongoDB integration for efficient data storage'
    ],
    images: [],
    githubUrl: null,
    liveUrl: null,
    isPrivate: true
  }
]

const Projects = () => {
  const projectsArray = 'Projects'.split('')
  const [letterClass, setLetterClass] = useState('text-animate')
  const [filter, setFilter] = useState('All')

  useEffect(() => {
    const timer = setTimeout(() => {
      setLetterClass('text-animate-hover')
    }, 2000)
    return () => clearTimeout(timer)
  }, [])

  // Get unique categories for filtering
  const categories = ['All', ...new Set(projects.map(project => project.category))]

  // Filter projects based on selected category
  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(project => project.category === filter)

  return (
    <>
      <div className="container projects-page">
        <div className="text-zone">
          <h1>
            <AnimatedLetters
              letterClass={letterClass}
              strArray={projectsArray}
              idx={15}
            />
          </h1>
          <p>
           A collection of my technical projects across web development, including backend systems,
            frontend interfaces, and full-stack applications. Each project highlights practical
             problem-solving using modern technologies like Node.js, React, MongoDB, and EJS,
              demonstrating my ability to build scalable and user-focused solutions.
          </p>
          
          {/* Category Filter */}
          <div className="filter-container">
            {categories.map(category => (
              <button
                key={category}
                className={`filter-btn ${filter === category ? 'active' : ''}`}
                onClick={() => setFilter(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-container">
          <div className="projects-grid">
            {filteredProjects.map((project, index) => (
              <div key={project.id} className="project-card" style={{animationDelay: `${index * 0.1}s`}}>
                {/* Project Images Section - with provision for multiple images */}
                {project.images && project.images.length > 0 && (
                  <div className="project-images">
                    <div className="image-carousel">
                      {project.images.map((image, idx) => (
                        <img key={idx} src={image} alt={`${project.title} ${idx + 1}`} />
                      ))}
                    </div>
                  </div>
                )}
                
                <div className="project-content">
                  <div className="project-header">
                    <div className="project-meta">
                      <span className="category">{project.category}</span>
                      <span className="year">{project.year}</span>
                      <span className={`status ${project.status.toLowerCase()}`}>
                        {project.status}
                      </span>
                    </div>
                    <h3 className="project-title">{project.title}</h3>
                    <p className="company">{project.company}</p>
                  </div>

                  <p className="project-description">{project.description}</p>

                  <div className="project-features">
                    <h4>Key Features:</h4>
                    <ul>
                      {project.features.map((feature, idx) => (
                        <li key={idx}>{feature}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="technologies">
                    {project.technologies.map((tech, idx) => (
                      <span key={idx} className="tech-tag">{tech}</span>
                    ))}
                  </div>

                  <div className="project-links">
                    {project.githubUrl && (
                      <a href={project.githubUrl} target="_blank" rel="noreferrer" className="project-link">
                        <FontAwesomeIcon icon={faCodeBranch} />
                        <span>Code</span>
                      </a>
                    )}
                    {project.liveUrl && (
                      <a href={project.liveUrl} target="_blank" rel="noreferrer" className="project-link">
                        <FontAwesomeIcon icon={faExternalLinkAlt} />
                        <span>Live Demo</span>
                      </a>
                    )}
                    {project.isPrivate && (
                      <span className="private-indicator">
                        <FontAwesomeIcon icon={faCode} />
                        <span>Private Project</span>
                      </span>
                    )}
                  </div>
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

export default Projects
