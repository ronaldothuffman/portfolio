'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { GraduationCap, Award, Calendar, MapPin } from 'lucide-react'
import { 
  FaUniversity, 
  FaBookOpen, 
  FaTrophy, 
  FaUserGraduate, 
  FaMicroscope, 
  FaCode, 
  FaChartBar, 
  FaBrain,
  FaLaptopCode,
  FaDatabase,
  FaRobot,
  FaCogs
} from 'react-icons/fa'
import Image from 'next/image'

const Education = () => {
  const education = [
    {
      institution: 'Johns Hopkins Whiting School of Engineering',
      degree: 'Master of Science in Data Science',
      specialization: 'Machine Learning & Artificial Intelligence',
      duration: '2019 - 2022',
      location: 'Stanford, CA',
      gpa: '3.8/4.0',
      description: 'Focused on advanced machine learning algorithms, deep learning, and AI research. Completed thesis on "Neural Architecture Search for Efficient Model Design".',
      achievements: [
        'Published 2 research papers in top-tier ML conferences',
        'Graduate Teaching Assistant for CS229: Machine Learning',
        'Recipient of Stanford Graduate Fellowship',
        'Led ML research group with 8 graduate students'
      ],
      relevantCourses: [
        'CS229: Machine Learning',
        'CS231n: Convolutional Neural Networks',
        'CS224n: Natural Language Processing',
        'CS236: Deep Generative Models',
        'CS330: Deep Multi-Task Learning'
      ],
      logoUrl: 'https://media.licdn.com/dms/image/v2/C560BAQHHBw550ZGOBw/company-logo_100_100-alternative/company-logo_100_100-alternative/0/1630640516415/johns_hopkins_whiting_school_of_engineering_logo?e=2147483647&v=beta&t=-QdoPPhix2y9Of-VA1CNCOE4g9RBLoYvZF8t5ooyPik',
      achievementIcons: [FaMicroscope, FaUserGraduate, FaTrophy, FaBrain],
      courseIcons: [FaBrain, FaRobot, FaCode, FaCogs, FaLaptopCode]
    },
    {
      institution: 'University of Washington',
      degree: 'Bachelor of Science in Statistics',
      specialization: 'Statistics & Computer Science',
      duration: '2015 - 2019',
      location: 'Seattle, WA',
      gpa: '3.7/4.0',
      description: 'Comprehensive program covering statistics, computer science, and domain expertise. Focused on data analysis, visualization, and machine learning applications.',
      achievements: [
        'Magna Cum Laude graduation with Statistics & Computer Science specialization',
        'Dean\'s List for 6 consecutive semesters with strong performance in both Statistics and CS courses',
        'President of Statistics Student Association, organizing data science workshops and competitions',
        'Undergraduate Research Assistant in Statistical Machine Learning Lab, contributing to research on Bayesian methods'
      ],
      relevantCourses: [
        'Stat 134: Concepts of Probability',
        'CS 189: Introduction to Machine Learning',
        'Stat 340: Introduction to Statistical Computing',
        'CS 170: Efficient Algorithms and Intractable Problems',
        'Stat 390: Statistical Methods in Engineering and Science'
      ],
      logoUrl: 'https://media.licdn.com/dms/image/v2/C4D0BAQEMmhF9TqUCgA/company-logo_200_200/company-logo_200_200/0/1630545704089/university_of_washington_logo?e=2147483647&v=beta&t=Cz4u_CJ37_3qy4WxHw5mcN7XPTVrGvU-PMWcoIDV6YQ',
      achievementIcons: [FaTrophy, FaBookOpen, FaUserGraduate, FaMicroscope],
      courseIcons: [FaChartBar, FaBrain, FaDatabase, FaCode, FaCogs]
    }
  ]

  return (
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Education
          </h2>
          <p className="text-lg text-white max-w-2xl mx-auto">
            A strong academic foundation in computer science, data science, and machine learning from top-tier universities.
          </p>
        </motion.div>

        <div className="space-y-8">
          {education.map((edu, index) => (
            <motion.div
              key={edu.institution}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-gray-800 rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
                <div className="w-100 h-100 bg-white rounded-lg flex items-center justify-center mx-auto lg:mx-0 lg:mb-0">
                  <Image
                    src={edu.logoUrl}
                    alt={`${edu.institution} logo`}
                    width={150}
                    height={150}
                    className="object-contain"
                  />
                </div>
                <div className="flex-1 ml-8">
                  <div className="flex items-center space-x-3 mb-2">
                    <div>
                      <h3 className="text-2xl font-bold text-white">{edu.institution}</h3>
                      <h4 className="text-xl font-semibold text-white">{edu.degree}</h4>
                      <p className="text-gray-300">{edu.specialization}</p>
                    </div>
                  </div>
                  <p className="text-white mb-4 leading-relaxed">{edu.description}</p>
                </div>
                
                <div className="flex flex-col space-y-2 lg:ml-8 lg:text-right">
                  <div className="flex items-center space-x-2 text-white">
                    <Calendar className="w-5 h-5" />
                    <span className="font-medium">{edu.duration}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-white">
                    <MapPin className="w-5 h-5" />
                    <span>{edu.location}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-white">
                    <Award className="w-5 h-5" />
                    <span className="font-medium">GPA: {edu.gpa}</span>
                  </div>
                </div>
              </div>

              {/* <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <h5 className="text-lg font-semibold text-white mb-3">Key Achievements:</h5>
                  <ul className="space-y-3">
                    {edu.achievements.map((achievement, idx) => (
                      <li key={idx} className="flex items-start space-x-3 text-white">
                        <div className="w-8 h-8 bg-gray-700 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                          {React.createElement(edu.achievementIcons[idx], { className: "w-4 h-4 text-white" })}
                        </div>
                        <span className="pt-1">{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h5 className="text-lg font-semibold text-white mb-3">Relevant Courses:</h5>
                  <div className="space-y-2">
                    {edu.relevantCourses.map((course, idx) => (
                      <div key={course} className="flex items-center space-x-3">
                        <div className="w-6 h-6 bg-gray-700 rounded flex items-center justify-center flex-shrink-0">
                          {React.createElement(edu.courseIcons[idx], { className: "w-3 h-3 text-white" })}
                        </div>
                        <span className="text-white text-sm">{course}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div> */}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center space-x-4 bg-gray-800 rounded-full px-6 py-3">
            <GraduationCap className="w-5 h-5 text-white" />
            <span className="text-white font-medium">6 Years of Academic Excellence</span>
            <Award className="w-5 h-5 text-white" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Education