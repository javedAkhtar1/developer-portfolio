import Navbar from '@/components/shared/Navbar'
import React from 'react'
import Hero from './_components/Hero'
import Experience from './_components/Experience'
import Projects from './_components/Projects'
import Skills from './_components/Skills'
import Contact from './_components/Contact'

function HomePage() {
  return (
    <>
    <Navbar />
    <Hero />
    <Experience />
    <Projects />
    <Skills />
    <Contact />
    </>
  )
}

export default HomePage
