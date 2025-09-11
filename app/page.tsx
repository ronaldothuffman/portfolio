'use client'

import { motion } from 'framer-motion'
import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Experience from '@/components/Experience'
import Education from '@/components/Education'
import Certifications from '@/components/Certifications'
import Skills from '@/components/Skills'
import Projects from '@/components/Projects'
import InteractiveElement from '@/components/InteractiveElement'
import Footer from '@/components/Footer'
import { Star } from '@/components/Star'
export default function Home() {
  return (
    <main className="min-h-screen bg-gray-900 relative">
      {/* Background Star Component */}
      <Star />
      
      {/* Content with higher z-index */}
      <div className="relative z-10">
        <Navigation />
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Education />
          <Certifications />
          <Projects />
          {/* <InteractiveElement /> */}
          <Footer />
        </motion.div>
      </div>
    </main>
  )
}
