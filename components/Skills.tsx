'use client'

import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { 
  SiPython, 
  SiTensorflow, 
  SiPytorch, 
  SiPandas, 
  SiNumpy, 
  SiScikitlearn, 
  SiMysql, 
  SiGit, 
  SiDocker, 
  SiAmazonaws, 
  SiJupyter, 
  SiLinux,
  SiHtml5,
  SiCss3,
  SiReact,
  SiJavascript,
  SiTypescript,
  SiR,
  SiOpencv,
  SiKeras,
  SiFastapi,
  SiRedis,
  SiMongodb,
  SiStreamlit,
  SiInfluxdb,
  SiKubernetes,
  SiGithub,
  SiVisualstudiocode,
  SiOpenai,
  SiGooglebard
} from 'react-icons/si'
import { FaJava, FaTerminal } from 'react-icons/fa'

const Skills = () => {
  const scrollContainerRef1 = useRef<HTMLDivElement>(null)
  const scrollContainerRef2 = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container1 = scrollContainerRef1.current
    const container2 = scrollContainerRef2.current
    if (!container1 || !container2) return

    let animationId: number
    let lastTime: number
    const scrollSpeed = 30 // pixels per second
    
    // Calculate the total width including duplicates
    const totalWidth1 = container1.scrollWidth
    const totalWidth2 = container2.scrollWidth
    let currentScroll1 = 0
    let currentScroll2 = totalWidth2 / 2 // Start from middle for row 2

    const animate = (currentTime: number) => {
      if (!lastTime) lastTime = currentTime
      
      const deltaTime = (currentTime - lastTime) / 1000 // Convert to seconds
      lastTime = currentTime

      // Row 1 moves left to right
      currentScroll1 += scrollSpeed * deltaTime
      if (currentScroll1 >= totalWidth1 / 2) {
        currentScroll1 = 0
      }
      container1.scrollLeft = currentScroll1

      // Row 2 moves right to left
      currentScroll2 -= scrollSpeed * deltaTime
      if (currentScroll2 <= 0) {
        currentScroll2 = totalWidth2 / 2
      }
      container2.scrollLeft = currentScroll2

      animationId = requestAnimationFrame(animate)
    }

    animationId = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(animationId)
    }
  }, [])
  const skillCategories = [
    {
      title: 'Programming Languages',
      skills: [
        { name: 'Python', level: 95 },
        { name: 'R', level: 85 },
        { name: 'SQL', level: 90 },
        { name: 'JavaScript', level: 80 },
        { name: 'Java', level: 75 },
      ]
    },
    {
      title: 'Machine Learning & AI',
      skills: [
        { name: 'TensorFlow', level: 90 },
        { name: 'PyTorch', level: 85 },
        { name: 'Scikit-learn', level: 95 },
        { name: 'Keras', level: 88 },
        { name: 'OpenCV', level: 80 },
      ]
    },
    {
      title: 'Data Science Tools',
      skills: [
        { name: 'Pandas', level: 95 },
        { name: 'NumPy', level: 90 },
        { name: 'Matplotlib', level: 85 },
        { name: 'Seaborn', level: 80 },
        { name: 'Jupyter', level: 95 },
      ]
    },
    {
      title: 'Cloud & DevOps',
      skills: [
        { name: 'AWS', level: 85 },
        { name: 'Docker', level: 80 },
        { name: 'Kubernetes', level: 75 },
        { name: 'Git', level: 90 },
        { name: 'CI/CD', level: 80 },
      ]
    }
  ]

  const technologies = [
    { name: 'Python', icon: SiPython, color: 'text-white' },
    { name: 'TensorFlow', icon: SiTensorflow, color: 'text-white' },
    { name: 'PyTorch', icon: SiPytorch, color: 'text-white' },
    { name: 'Pandas', icon: SiPandas, color: 'text-white' },
    { name: 'NumPy', icon: SiNumpy, color: 'text-white' },
    { name: 'Scikit-learn', icon: SiScikitlearn, color: 'text-white' },
    { name: 'HTML/CSS', icon: SiHtml5, color: 'text-white' },
    { name: 'React', icon: SiReact, color: 'text-white' },
    { name: 'JavaScript', icon: SiJavascript, color: 'text-white' },
    { name: 'TypeScript', icon: SiTypescript, color: 'text-white' },
    { name: 'Java', icon: FaJava, color: 'text-white' },
    { name: 'R', icon: SiR, color: 'text-white' },
    { name: 'OpenCV', icon: SiOpencv, color: 'text-white' },
    { name: 'Keras', icon: SiKeras, color: 'text-white' },
    { name: 'FastAPI', icon: SiFastapi, color: 'text-white' },
    { name: 'Redis', icon: SiRedis, color: 'text-white' },
    { name: 'MongoDB', icon: SiMongodb, color: 'text-white' },
    { name: 'Streamlit', icon: SiStreamlit, color: 'text-white' },
    { name: 'InfluxDB', icon: SiInfluxdb, color: 'text-white' },
    { name: 'MySQL', icon: SiMysql, color: 'text-white' },
    { name: 'Git', icon: SiGit, color: 'text-white' },
    { name: 'Docker', icon: SiDocker, color: 'text-white' },
    { name: 'AWS', icon: SiAmazonaws, color: 'text-white' },
    { name: 'Jupyter', icon: SiJupyter, color: 'text-white' },
    { name: 'Linux', icon: SiLinux, color: 'text-white' },
    { name: 'Kubernetes', icon: SiKubernetes, color: 'text-white' },
    { name: 'GitHub', icon: SiGithub, color: 'text-white' },
    { name: 'VS Code', icon: SiVisualstudiocode, color: 'text-white' },
    { name: 'ChatGPT', icon: SiOpenai, color: 'text-white' },
    { name: 'Gemini', icon: SiGooglebard, color: 'text-white' },
    { name: 'Bash', icon: FaTerminal, color: 'text-white' },
  ]

  // Split technologies into two rows
  const row1Technologies = technologies.slice(0, Math.ceil(technologies.length / 2))
  const row2Technologies = technologies.slice(Math.ceil(technologies.length / 2))

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Skills & Technologies
          </h2>
          <p className="text-lg text-white max-w-2xl mx-auto">
            A comprehensive overview of my technical expertise and the tools I use to build intelligent systems.
          </p>
        </motion.div>

        {/* Technology Carousel - Two Rows */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="relative overflow-hidden space-y-6">
            {/* Background decorative elements */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-10 left-20 w-2 h-2 bg-pink-300 rounded-full opacity-30 float-dots"></div>
              <div className="absolute top-20 right-32 w-3 h-3 bg-blue-300 rounded-full opacity-30 float-dots" style={{ animationDelay: '1s' }}></div>
              <div className="absolute bottom-10 left-40 w-2 h-2 bg-purple-300 rounded-full opacity-30 float-dots" style={{ animationDelay: '2s' }}></div>
              <div className="absolute bottom-20 right-20 w-3 h-3 bg-green-300 rounded-full opacity-30 float-dots" style={{ animationDelay: '0.5s' }}></div>
              
              {/* Connection lines */}
              <svg className="absolute inset-0 w-full h-full" style={{ zIndex: 1 }}>
                <line 
                  x1="20%" 
                  y1="10%" 
                  x2="40%" 
                  y2="20%" 
                  stroke="rgba(236, 72, 153, 0.2)" 
                  strokeWidth="1" 
                  className="connection-line"
                  style={{ animationDelay: '0.5s' }}
                />
                <line 
                  x1="40%" 
                  y1="20%" 
                  x2="60%" 
                  y2="15%" 
                  stroke="rgba(59, 130, 246, 0.2)" 
                  strokeWidth="1" 
                  className="connection-line"
                  style={{ animationDelay: '1s' }}
                />
                <line 
                  x1="60%" 
                  y1="15%" 
                  x2="80%" 
                  y2="25%" 
                  stroke="rgba(147, 51, 234, 0.2)" 
                  strokeWidth="1" 
                  className="connection-line"
                  style={{ animationDelay: '1.5s' }}
                />
              </svg>
            </div>
            
            {/* Row 1 - Moving Left to Right */}
            <div className="relative">
              {/* Gradient fade effects */}
              <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-gray-900 to-transparent z-10 pointer-events-none"></div>
              <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-gray-900 to-transparent z-10 pointer-events-none"></div>
              
              <div 
                ref={scrollContainerRef1}
                className="tech-carousel flex space-x-4 overflow-x-hidden scrollbar-hide pb-4" 
                style={{ 
                  scrollbarWidth: 'none', 
                  msOverflowStyle: 'none',
                  scrollBehavior: 'auto'
                }}
              >
                {/* Original items */}
                {row1Technologies.map((tech, index) => {
                  const IconComponent = tech.icon
                  return (
                    <motion.div
                      key={tech.name}
                      initial={{ opacity: 0, x: 50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                       className="flex-shrink-0 flex flex-col items-center p-6 bg-gray-800 rounded-xl shadow-lg min-w-[140px]"
                     >
                       <div className="mb-3  p-2 rounded-lg bg-gray-700">
                         <IconComponent 
                           size={28} 
                           className="text-white"
                         />
                       </div>
                       <div className="text-sm font-medium text-white text-center">
                         {tech.name}
                       </div>
                    </motion.div>
                  )
                })}
                
                {/* Duplicate items for infinite scroll */}
                {row1Technologies.map((tech, index) => {
                  const IconComponent = tech.icon
                  return (
                    <motion.div
                      key={`duplicate-row1-${tech.name}`}
                      initial={{ opacity: 0, x: 50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: (row1Technologies.length + index) * 0.1 }}
                      viewport={{ once: true }}
                       className="flex-shrink-0 flex flex-col items-center p-6 bg-gray-800 rounded-xl shadow-lg min-w-[140px]"
                     >
                       <div className="mb-3  p-2 rounded-lg bg-gray-700">
                         <IconComponent 
                           size={28} 
                           className="text-white"
                         />
                       </div>
                       <div className="text-sm font-medium text-white text-center">
                         {tech.name}
                       </div>
                    </motion.div>
                  )
                })}
              </div>
            </div>

            {/* Row 2 - Moving Right to Left */}
            <div className="relative">
              {/* Gradient fade effects */}
              <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-gray-900 to-transparent z-10 pointer-events-none"></div>
              <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-gray-900 to-transparent z-10 pointer-events-none"></div>
              
              <div 
                ref={scrollContainerRef2}
                className="tech-carousel flex space-x-4 overflow-x-hidden scrollbar-hide pb-4" 
                style={{ 
                  scrollbarWidth: 'none', 
                  msOverflowStyle: 'none',
                  scrollBehavior: 'auto'
                }}
              >
                {/* Original items */}
                {row2Technologies.map((tech, index) => {
                  const IconComponent = tech.icon
                  return (
                    <motion.div
                      key={tech.name}
                      initial={{ opacity: 0, x: -50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                       className="flex-shrink-0 flex flex-col items-center p-6 bg-gray-800 rounded-xl shadow-lg min-w-[140px]"
                     >
                       <div className="mb-3  p-2 rounded-lg bg-gray-700">
                         <IconComponent 
                           size={28} 
                           className="text-white"
                         />
                       </div>
                       <div className="text-sm font-medium text-white text-center">
                         {tech.name}
                       </div>
                    </motion.div>
                  )
                })}
                
                {/* Duplicate items for infinite scroll */}
                {row2Technologies.map((tech, index) => {
                  const IconComponent = tech.icon
                  return (
                    <motion.div
                      key={`duplicate-row2-${tech.name}`}
                      initial={{ opacity: 0, x: -50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: (row2Technologies.length + index) * 0.1 }}
                      viewport={{ once: true }}
                       className="flex-shrink-0 flex flex-col items-center p-6 bg-gray-800 rounded-xl shadow-lg min-w-[140px]"
                     >
                       <div className="mb-3  p-2 rounded-lg bg-gray-700">
                         <IconComponent 
                           size={28} 
                           className="text-white"
                         />
                       </div>
                       <div className="text-sm font-medium text-white text-center">
                         {tech.name}
                       </div>
                    </motion.div>
                  )
                })}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
