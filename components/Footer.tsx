'use client'

import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Phone, Heart } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 dark:bg-black text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center space-y-8"
        >
          {/* Contact Information */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold">Let's Connect</h3>
            <p className="text-gray-300 max-w-2xl mx-auto">
              I'm always interested in discussing machine learning projects, 
              AI research, and opportunities to collaborate on innovative solutions.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex justify-center space-x-6">
            <a
              href="https://www.linkedin.com/in/ronald-tang11"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-gray-800 hover:bg-blue-600 transition-all duration-300 hover:scale-110 group"
            >
              <Linkedin className="w-6 h-6 group-hover:text-white" />
            </a>
            <a
              href="https://github.com/ai-joon"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-gray-800 hover:bg-gray-600 transition-all duration-300 hover:scale-110 group"
            >
              <Github className="w-6 h-6 group-hover:text-white" />
            </a>
            <a
              href="mailto:ronaldo.t.huffman@gmail.com"
              className="p-3 rounded-full bg-gray-800 hover:bg-red-600 transition-all duration-300 hover:scale-110 group"
            >
              <Mail className="w-6 h-6 group-hover:text-white" />
            </a>
            <a
              href="tel:+1 510 291 8453"
              className="p-3 rounded-full bg-gray-800 hover:bg-green-600 transition-all duration-300 hover:scale-110 group"
            >
              <Phone className="w-6 h-6 group-hover:text-white" />
            </a>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap justify-center gap-8 text-sm">
            <a href="#home" className="text-gray-300 hover:text-white transition-colors duration-200">
              Home
            </a>
            <a href="#about" className="text-gray-300 hover:text-white transition-colors duration-200">
              About
            </a>
            <a href="#skills" className="text-gray-300 hover:text-white transition-colors duration-200">
              Skills
            </a>
            <a href="#projects" className="text-gray-300 hover:text-white transition-colors duration-200">
              Projects
            </a>
            <a href="/resume" className="text-gray-300 hover:text-white transition-colors duration-200">
              Resume
            </a>
          </div>

          {/* Copyright */}
          <div className="pt-8 border-t border-gray-800">
            <div className="flex items-center justify-center space-x-2 text-gray-400">
              <span>© {currentYear} Ronald Tang</span>

            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer
