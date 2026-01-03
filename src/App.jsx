import React from 'react'
import Navbar from './componenets/layout/Navbar'
import Hero from './componenets/sections/Hero'
import About from './componenets/sections/About'
import Projects from './componenets/sections/Projects'
import Skills from './componenets/sections/Skills'
import Contact from './componenets/sections/Contact'


const App = () => {
  return (
    <div>
      <Navbar/>
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
    </div>
  )
}

export default App