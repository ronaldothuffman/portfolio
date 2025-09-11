'use client'

import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Phone, FileText } from 'lucide-react'
import Image from 'next/image'

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1
    }
  }

  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-16 bg-gray-900">
      <div className="max-w-5xl mx-auto text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
           {/* Anonymous AI Engineer Avatar */}
           <motion.div variants={itemVariants} className="flex justify-center">
             <div className="relative">
               <div className="w-72 h-72 rounded-full overflow-hidden shadow-2xl border-4 border-gray-700 hover:border-gray-500 transition-all duration-300">
                 <Image 
                   src="/images/avatar.png"
                   alt="AI Engineer Avatar"
                   width={288}
                   height={288}
                   quality={100}
                   priority
                   className="w-full h-full object-cover"
                 />
               </div>
               
               {/* Online Status Indicator */}
               <div className="absolute -top-2 -right-2 w-8 h-8 bg-green-600 rounded-full flex items-center justify-center shadow-lg">
                 <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
               </div>
             </div>
           </motion.div>

          {/* Name and Title */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white">
              Ronald Tang
            </h1>
            <div className="text-xl sm:text-2xl lg:text-3xl text-white">
              <span className="font-semibold">Machine Learning Engineer</span>
            </div>
            <p className="text-lg sm:text-xl text-white max-w-2xl mx-auto">
              Ex-Amazonian · M.S. in Data Science · Software Developer
            </p>
          </motion.div>

          {/* Social Links */}
          <motion.div variants={itemVariants} className="flex justify-center space-x-6">
            <a
              href="https://www.linkedin.com/in/ronald-tang11"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-gray-800 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 group"
            >
              <Linkedin className="w-6 h-6 text-white" />
            </a>
            <a
              href="https://github.com/ronaldtang"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-gray-800 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 group"
            >
              <Github className="w-6 h-6 text-white" />
            </a>
            <a
              href="mailto:ronaldo.t.huffman@gmail.com"
              className="p-3 rounded-full bg-gray-800 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 group"
            >
              <Mail className="w-6 h-6 text-white" />
            </a>
            <a
              href="tel:+13302933308"
              className="p-3 rounded-full bg-gray-800 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 group"
            >
              <Phone className="w-6 h-6 text-white" />
            </a>
            <a
              href="https://flowcv.com/resume/tpsuiiajkbug"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-gray-800 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 group"
            >
              <FileText className="w-6 h-6 text-white" />
            </a>
          </motion.div>

          {/* CTA Button */}
          <motion.div variants={itemVariants} className="pt-8">
            <a
              href="#about"
              className="inline-flex items-center px-8 py-4 bg-gray-800 text-white font-semibold rounded-full hover:bg-gray-700 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Read more about my journey →
            </a>
          </motion.div>

          {/* Floating Elements */}
          <div className="absolute top-20 left-10 w-20 h-20 bg-gray-800 rounded-full opacity-20 animate-float"></div>
          <div className="absolute top-40 right-10 w-16 h-16 bg-gray-800 rounded-full opacity-20 animate-float" style={{ animationDelay: '1s' }}></div>
          <div className="absolute bottom-20 left-20 w-12 h-12 bg-gray-800 rounded-full opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
