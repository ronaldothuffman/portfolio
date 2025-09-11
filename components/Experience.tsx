'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Calendar, MapPin, Building2, ChevronDown, ChevronUp } from 'lucide-react'
import { 
  FaLaptopCode, 
  FaBrain, 
  FaRocket, 
  FaChartLine, 
  FaUsers, 
  FaCogs, 
  FaDatabase, 
  FaCloud,
  FaMicrochip,
  FaEye,
  FaRobot,
  FaCode
} from 'react-icons/fa'
import Image from 'next/image'

const Experience = () => {
  const [expandedItems, setExpandedItems] = useState<Set<number>>(new Set())

  const toggleExpanded = (index: number) => {
    const newExpanded = new Set(expandedItems)
    if (newExpanded.has(index)) {
      newExpanded.delete(index)
    } else {
      newExpanded.add(index)
    }
    setExpandedItems(newExpanded)
  }

  const experiences = [
    {
      company: 'Sardine',
      position: 'Machine Learning Engineer',
      duration: 'Jun 2024 - Sep 2025',
      location: 'San Francisco, CA',
      description: 'Engineered and deployed a RAG-MCP pipeline for a DeFi Risk Agent, enabling real-time estimation of Ethereum wallet risk by integrating transaction history, balances, and multi-protocol active positions.',
      achievements: [
        'Developed a Multi-AI Agent System for Healthcare that leverages LLMs, RAG pipelines, vector search, and custom reranking models to provide personalized therapy recommendations while ensuring HIPAA-compliant data handling and real-time treatment updates',
        'Architected and trained advanced machine learning models (Random Forest, XGBoost) with pairwise comparison learning, effectively addressing the challenge of missing labeled risk data and ensuring accurate relative risk assessment',
        'Spearheaded the development of multiple Generative AI applications using diverse tech stacks, including LLMOps tools, Vector Databases, and both proprietary and open-source LLMs, to enable capabilities such as entity extraction, question answering, data analysis, and intent detection',
        'Led the end-to-end deployment of fine-tuned LLMs on AWS SageMaker with canary deployment strategies, ensuring low-risk production rollouts, real-time monitoring, and continuous system stability'
      ],
      technologies: ['Python', 'TensorFlow', 'PyTorch', 'AWS SageMaker', 'RAG', 'Vector Databases', 'LLMOps', 'Docker', 'Kubernetes'],
      logoUrl: 'https://media.licdn.com/dms/image/v2/D4E0BAQG3vLNPvSpsgA/company-logo_200_200/B4EZh1TciHHgAI-/0/1754314689345/sardineai_logo?e=2147483647&v=beta&t=Zjdy28XB2860iUwBt18dZZ1iNd2kTfC6IUi0kufOaOc',
      achievementIcons: [FaChartLine, FaRocket, FaUsers, FaCloud]
    },
    {
      company: 'Amazon',
      position: 'Machine Learning Engineer',
      duration: 'Sep 2022 - May 2024',
      location: 'Seattle, WA',
      description: 'Fine-tuned an open-source LLM using QLoRa, achieving a 5+ point BLEU score improvement over GPT-3.5-turbo, while reducing model size by 95%, cutting inference costs by 1x, and applying post-training quantization via Llama.cpp with robust hallucination mitigation.',
      achievements: [
        'Evaluated Retrieval-Augmented Generation (RAG) pipelines using the Ragas framework for offline benchmarking and built an A/B testing infrastructure for online evaluation, diagnosing quality issues and continuously optimizing response accuracy',
        'Implemented the complete RLHF (Reinforcement Learning from Human Feedback) lifecycle and boosted system performance by applying the Direct Preference Optimization (DPO) algorithm for more scalable and sample-efficient fine-tuning',
        'Developed advanced NLP models for real-time text processing and analysis',
        'Collaborated with cross-functional teams to integrate AI solutions into production systems'
      ],
      technologies: ['Python', 'PyTorch', 'QLoRa', 'RLHF', 'DPO', 'Ragas', 'Llama.cpp', 'A/B Testing', 'MongoDB'],
      logoUrl: 'https://media.licdn.com/dms/image/v2/D4E0BAQFqdm1TZ-RZKQ/company-logo_200_200/B4EZgOay6gHEAQ-/0/1752588562343/amazon_web_services_logo?e=2147483647&v=beta&t=L_95VfIB_frYmSkKvsaR1DqzM2bgMlEc0qz1InUwNZQ',
      achievementIcons: [FaMicrochip, FaRocket, FaCogs, FaUsers]
    },
    {
      company: 'Nordstrom',
      position: 'Machine Learning Engineer',
      duration: 'Jan 2019 - Jul 2020',
      location: 'Seattle, WA',
      description: 'Developed and deployed personalized recommendation systems using machine learning algorithms and real-time analytics, improving customer engagement and conversion rates.',
      achievements: [
        'Designed and implemented secure API services with comprehensive unit and integration testing to ensure reliability and scalability',
        'Built a fully automated A/B testing analysis system leveraging AWS (S3, Lambda, CloudWatch, ElasticSearch, Snowplow) to drive data-informed product decisions',
        'Architected and operationalized an MLOps pipeline on AWS, integrating MLflow for model tracking, Lambda Authorizer, and IAM for authentication and compliance-grade security',
        'Achieved 40% cost and performance optimization of data pipelines by fine-tuning Spark jobs, implementing autoscaling EMR clusters, and applying partitioning/modular design strategies—resulting in high-quality, near-real-time datasets for machine learning and analytics'
      ],
      technologies: ['Python', 'AWS S3', 'AWS Lambda', 'CloudWatch', 'ElasticSearch', 'Snowplow', 'MLflow', 'IAM', 'Spark', 'EMR', 'MLOps'],
      logoUrl: 'https://media.licdn.com/dms/image/v2/D560BAQGFmI0mWPUJdw/company-logo_200_200/company-logo_200_200/0/1666026884352/nordstrom_logo?e=2147483647&v=beta&t=qunqF-rqvoaT-ZXFfMU7zN4CfnEkxaD2DZshXd9iC_U',
      achievementIcons: [FaCode, FaChartLine, FaDatabase, FaLaptopCode, FaMicrochip, FaRocket]
    },
    {
       company: 'University of Washington',
       position: 'UbiComp Research Assistant',
       duration: 'Jan 2018 - Dec 2018',
       location: 'Seattle, WA',
       description: 'Contributed to the development of a sleep survey mobile app to deliver personalized recommendations for improving sleep quality.',
       achievements: [
         'Collaborated with researchers to design and implement features that enabled secure and user-friendly data collection',
         'Built automation scripts to query the Firebase database and send email reminders to participants with pending responses',
         'Improved participant compliance and data reliability through streamlined survey monitoring and notification workflows',
         'Supported research efforts in ubiquitous health monitoring and personalized wellness interventions at Washington University'
       ],
       technologies: ['Python', 'Firebase', 'Mobile Development', 'Data Collection', 'Email Automation', 'Research Tools'],
      logoUrl: 'https://media.licdn.com/dms/image/v2/C4D0BAQEMmhF9TqUCgA/company-logo_200_200/company-logo_200_200/0/1630545704089/university_of_washington_logo?e=2147483647&v=beta&t=Cz4u_CJ37_3qy4WxHw5mcN7XPTVrGvU-PMWcoIDV6YQ',
      achievementIcons: [FaCode, FaChartLine, FaDatabase, FaLaptopCode]
    },
    {
       company: 'Nordstrom',
       position: 'Software Engineer Intern',
       duration: 'Jun 2018 - Aug 2018',
       location: 'Seattle, WA',
       description: 'Summer internship at Nordstrom developing responsive Single Page Applications (SPAs) using React and Redux to enhance user engagement with dynamic content loading and efficient state management.',
       achievements: [
         'Built a serverless SPA leveraging AWS services such as S3, API Gateway, Lambda, and DynamoDB for scalability and reduced operational overhead',
         'Improved system reliability and maintainability by dividing applications into modular microservices based on functionality',
         'Enhanced user experience through dynamic content loading and efficient state management',
         'Collaborated with development teams to implement modern web development practices'
       ],
       technologies: ['React', 'Redux', 'AWS S3', 'API Gateway', 'Lambda', 'DynamoDB', 'JavaScript', 'Microservices'],
       logoUrl: 'https://media.licdn.com/dms/image/v2/D560BAQGFmI0mWPUJdw/company-logo_200_200/company-logo_200_200/0/1666026884352/nordstrom_logo?e=2147483647&v=beta&t=qunqF-rqvoaT-ZXFfMU7zN4CfnEkxaD2DZshXd9iC_U',
       achievementIcons: [FaCode, FaChartLine, FaDatabase, FaLaptopCode]
     }
  ]

  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Professional Experience
          </h2>
          <p className="text-lg text-white max-w-2xl mx-auto">
            A journey through my career in machine learning and data science, building intelligent systems that make a real impact.
          </p>
        </motion.div>

        <div className="space-y-6">
          {experiences.map((exp, index) => {
            const isExpanded = expandedItems.has(index)
            return (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
              >
                {/* Header - Always Visible */}
                <div 
                  className="p-6 cursor-pointer"
                  onClick={() => toggleExpanded(index)}
                >
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center">
                          <Image
                            src={exp.logoUrl}
                            alt={`${exp.company} logo`}
                            width={64}
                            height={64}
                            className="object-contain"
                          />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-white">{exp.company}</h3>
                          <h4 className="text-lg font-semibold text-white">{exp.position}</h4>
                        </div>
                      </div>
                      <p className="text-white mb-4 leading-relaxed text-sm">{exp.description}</p>
                    </div>
                    
                    <div className="flex items-center justify-between lg:ml-8">
                      <div className="flex flex-col space-y-2 lg:text-right">
                        <div className="flex items-center space-x-2 text-white">
                          <Calendar className="w-4 h-4" />
                          <span className="font-medium text-sm">{exp.duration}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-white">
                          <MapPin className="w-4 h-4" />
                          <span className="text-sm">{exp.location}</span>
                        </div>
                      </div>
                      <div className="ml-4">
                        <motion.div
                          animate={{ rotate: isExpanded ? 180 : 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <ChevronDown className="w-6 h-6 text-white" />
                        </motion.div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Collapsible Content */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 border-t border-gray-700">
                        <div className="mb-6 pt-6">
                          <h5 className="text-lg font-semibold text-white mb-3">Key Achievements:</h5>
                          <ul className="space-y-3">
                            {exp.achievements.map((achievement, idx) => (
                              <motion.li 
                                key={idx} 
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="flex items-start space-x-3 text-white"
                              >
                                <div className="w-8 h-8 bg-gray-700 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                                  {React.createElement(exp.achievementIcons[idx], { className: "w-4 h-4 text-white" })}
                                </div>
                                <span className="pt-1 text-sm leading-relaxed">{achievement}</span>
                              </motion.li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h5 className="text-lg font-semibold text-white mb-3">Technologies Used:</h5>
                          <div className="flex flex-wrap gap-2">
                            {exp.technologies.map((tech, techIdx) => (
                              <motion.span
                                key={tech}
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: techIdx * 0.05 }}
                                className="px-3 py-1 bg-gray-700 text-white text-sm rounded-full"
                              >
                                {tech}
                              </motion.span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>

        {/* Career Timeline Visual */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center space-x-4 bg-gray-800 rounded-full px-6 py-3">
            <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
            <span className="text-white font-medium">8+ Years of Professional Experience</span>
            <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Experience
