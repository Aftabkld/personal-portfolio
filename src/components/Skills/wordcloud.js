import React, { useEffect, useState } from 'react'

import TagCloud from 'TagCloud'

const WordCloud = () => {
  const [isLoading, setLoad] = useState(true)

  const container = '.content'
  const texts = [
'JavaScript',
'Node.js',
'Express.js',
'React.js',
'MongoDB',
'MySQL',
'JWT Authentication',
'RESTful APIs',
'HTML5',
'CSS3',
'Tailwind CSS',
'Bootstrap',
'Git',
'GitHub',
'Linux',
'Core Java',
'Socket.io',
'EJS',
'Postman',
'Agile Methodologies',
'sql',
'Web Development',


  ]
  const options = {
    radius: 300,
    // animation speed
    // slow, normal, fast
    maxSpeed: 'fast',
    initSpeed: 'fast',
    // 0 = top
    // 90 = left
    // 135 = right-bottom
    direction: 135,
    // interact with cursor move on mouse out
    keep: true,
  }
  //   to render wordcloud each time the page is reloaded
  useEffect(() => {
    if (isLoading) {
      TagCloud(container, texts, options)
      setLoad(false)
    }
  })

  return (
    <div className="main">
      <span className="content"></span>
    </div>
  )
}

export default WordCloud
