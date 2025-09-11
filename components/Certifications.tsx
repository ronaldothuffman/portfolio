'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Award, ExternalLink, Calendar, Building2 } from 'lucide-react'
import { 
  FaAws, 
  FaGoogle, 
  FaMicrosoft, 
  FaBrain, 
  FaGraduationCap, 
  FaChartLine,
  FaCloud,
  FaRobot,
  FaCode,
  FaDatabase,
  FaEye,
  FaMicrochip
} from 'react-icons/fa'

// Type definition for certification
interface Certification {
  name: string
  issuer: string
  date: string
  credentialId: string
  description: string
  skills: string[]
  verificationUrl: string
  badgeColor: string
  icon?: any
  iconUrl?: string
}

const Certifications = () => {
  const certifications: Certification[] = [
    {
      name: 'AWS Certified Cloud Practitioner',
      issuer: 'Amazon Web Services',
      date: '2023',
      credentialId: '2843bd98-1454-4009-8818-f9c21f3d2c12',
      description: 'Amazon Web Service Training and Certification',
      skills: [
        'Amazon Web Service',
        'AWS Certification',
        'AWS Cloud',
        'MLOps',
        'Cloud Architecture'
      ],
      verificationUrl: 'https://www.credly.com/badges/2843bd98-1454-4009-8818-f9c21f3d2c12/linked_in_profile?trk=public_profile_see-credential',
      badgeColor: 'bg-orange-500',
      iconUrl: 'https://images.credly.com/size/340x340/images/00634f82-b07f-4bbd-a6bb-53de397fc3a6/image.png'
    },
    {
      name: 'Telstra Data Driven Decision Making',
      issuer: 'Harvard Business Publishing Corporate Learning',
      date: '2022',
      credentialId: '43e9433a-5176-40f8-ad03-d6aa48f62e11',
      description: 'Designe to develop the Data-Driven Decision-Making skills of leaders at Telstra',
      skills: [
        'Machine Learning',
        'Data Driven Decisin Making',
        'Data Analysis'
      ],
      verificationUrl: 'https://www.credly.com/badges/43e9433a-5176-40f8-ad03-d6aa48f62e11?source=linked_in_profile&trk=public_profile_see-credential',
      badgeColor: 'bg-blue-500',
      iconUrl: 'https://images.credly.com/size/340x340/images/24e0e15c-82c9-4ca8-b2fe-9118cc36a5f9/BlendedSolutions_Badge_600.png'
    },
    // {
    //   name: 'Microsoft Azure AI Engineer Associate',
    //   issuer: 'Microsoft',
    //   date: '2022',
    //   credentialId: 'AZ-AI-2022-003',
    //   description: 'Proves expertise in implementing AI solutions using Azure Cognitive Services and Azure Applied AI services.',
    //   skills: [
    //     'Azure Cognitive Services',
    //     'Azure Machine Learning',
    //     'Computer Vision',
    //     'Natural Language Processing',
    //     'Conversational AI'
    //   ],
    //   verificationUrl: 'https://www.credly.com/badges/azure-ai-engineer',
    //   badgeColor: 'bg-blue-600',
    //   icon: FaMicrosoft
    // },
    {
      name: 'Google Project Management',
      issuer: 'DeepLearning.AI (Coursera)',
      date: '2025',
      credentialId: 'IH08EKD90J98',
      description: 'Google Project Management Certification',
      skills: [
        'Management',
        'Planning',
        'Execution',
        'Monitoring',
        'Evaluation'
      ],
      verificationUrl: 'https://www.coursera.org/account/accomplishments/professional-cert/certificate/IH08EKD90J98?trk=public_profile_see-credential',
      badgeColor: 'bg-purple-500',
      iconUrl: 'https://d3njjcbhbojbot.cloudfront.net/api/utilities/v1/imageproxy/http://coursera-university-assets.s3.amazonaws.com/b4/5cb90bb92f420b99bf323a0356f451/Icon.png?auto=format%2Ccompress&dpr=1&w=80&h=80'
    },
    // {
    //   name: 'Machine Learning Engineer Nanodegree',
    //   issuer: 'Udacity',
    //   date: '2021',
    //   credentialId: 'UD-MLE-2021-005',
    //   description: 'Hands-on program covering ML engineering, model deployment, and production systems.',
    //   skills: [
    //     'ML Engineering',
    //     'Model Deployment',
    //     'MLOps',
    //     'A/B Testing',
    //     'Model Monitoring'
    //   ],
    //   verificationUrl: 'https://www.udacity.com/certificate/machine-learning-engineer',
    //   badgeColor: 'bg-green-500',
    //   icon: FaGraduationCap
    // },
    // {
    //   name: 'Certified Analytics Professional (CAP)',
    //   issuer: 'INFORMS',
    //   date: '2020',
    //   credentialId: 'CAP-2020-006',
    //   description: 'Validates expertise in analytics and data science methodologies, tools, and best practices.',
    //   skills: [
    //     'Analytics Methodology',
    //     'Data Management',
    //     'Statistical Analysis',
    //     'Business Problem Framing',
    //     'Model Lifecycle Management'
    //   ],
    //   verificationUrl: 'https://www.informs.org/Certification-Continuing-Ed/Certification',
    //   badgeColor: 'bg-indigo-500',
    //   icon: FaChartLine
    // }
  ]

  return (
    <section id="certifications" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Certifications
          </h2>
          <p className="text-lg text-white max-w-2xl mx-auto">
            Industry-recognized certifications that validate my expertise in machine learning, cloud platforms, and data science.
          </p>
        </motion.div>

        <div className="space-y-4">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 group w-full"
            >
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                {/* Left Section - Icon and Basic Info */}
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-gray-000 rounded-lg flex items-center justify-center flex-shrink-0 overflow-hidden">
                    {cert.iconUrl ? (
                      <img 
                        src={cert.iconUrl} 
                        alt={`${cert.name} badge`}
                        className="w-full h-full object-contain"
                      />
                    ) : (
                      React.createElement(cert.icon, { className: "w-8 h-8 text-white" })
                    )}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-2">
                      {cert.name}
                    </h3>
                    <div className="flex items-center space-x-4 text-gray-300 mb-2">
                      <div className="flex items-center space-x-2">
                        <Building2 className="w-4 h-4" />
                        <span className="text-sm">{cert.issuer}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4" />
                        <span className="text-sm">{cert.date}</span>
                      </div>
                    </div>
                    <p className="text-white text-sm leading-relaxed">
                      {cert.description}
                    </p>
                  </div>
                </div>

                {/* Right Section - Skills and Verification */}
                <div className="flex flex-col lg:items-end space-y-4">
                  {/* Skills */}
                  <div className="w-full lg:w-auto">
                    <h4 className="text-sm font-semibold text-white mb-2">Key Skills:</h4>
                    <div className="flex flex-wrap gap-1">
                      {cert.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2 py-1 bg-gray-700 text-white text-xs rounded"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Verification Link */}
                  <a
                    href={cert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-white hover:text-gray-300 transition-colors duration-200 flex items-center space-x-1 bg-gray-700 px-4 py-2 rounded-lg hover:bg-gray-600"
                  >
                    <span>Verify Credential</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Certifications
