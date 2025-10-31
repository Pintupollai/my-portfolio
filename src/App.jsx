


import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
// import Certificates from './components/Certificates';
import Contact from './components/Contact';



export default function App() {
  return (
    <div className="font-sans bg-cream text-charcoal scroll-smooth">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Education />
      {/* <Certificates /> */}
      <Contact/>
   

    </div>
  );
}
