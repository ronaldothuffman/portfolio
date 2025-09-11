'use client'

import { motion } from 'framer-motion'
import { Github, ExternalLink } from 'lucide-react'
import Image from 'next/image'

const Projects = () => {
  const featuredProjects = [
    {
      title: 'Risk Agent',
      description: 'Developed a DeFi Risk Agent that evaluates Ethereum wallet risk by aggregating on-chain data from protocols like Aave and Uniswap v3, analyzing transaction history, balances, and active positions.',
      technologies: ['Python', 'RAG', 'MCP', 'Random Forest', 'XGBoost', 'Ethereum', 'Aave', 'Uniswap', 'Vector Search'],
      githubUrl: '#',
      liveUrl: '#',
      image: 'https://c1.wallpaperflare.com/preview/449/7/697/business-computer-security-currency.jpg',
      featured: true
    },
    {
      title: 'Healthcare Multi AI Agent Systems',
      description: 'Built a Multi-AI Agent Healthcare System using GPT-3.5 for summarization, vector databases with healthcare-focused sentence transformers for patient similarity search, and a custom reranking model considering age and gender.',
      technologies: ['Python', 'GPT-3.5', 'Vector Databases', 'RAG', 'PostgreSQL', 'MCP', 'HyDE', 'Sentence Transformers'],
      githubUrl: '#',
      liveUrl: '#',
      image: 'https://c0.wallpaperflare.com/preview/810/376/64/care-connection-device-diagnosis.jpg',
      featured: true
    },
    {
      title: 'ETL Data Pipeline',
      description: 'Led the transformation layer of a large-scale data pipeline powering an item recommendation system for an e-commerce platform handling over 20 million daily events.',
      technologies: ['Apache Spark', 'AWS EMR', 'Kafka', 'S3', 'Glue', 'PySpark', 'AWS Step Functions', 'CloudWatch', 'IAM', 'KMS'],
      githubUrl: '#',
      liveUrl: '#',
      image: 'https://c1.wallpaperflare.com/preview/421/798/360/basket-business-carts-coins.jpg',
      featured: false
    },
    {
      title: 'Customer Support Chatbot using RAG',
      description: 'Designed and built a Retrieval-Augmented Generation (RAG) pipeline using LangChain, DSPy, InfluxDB, Weaviate, and multiple external APIs to deliver accurate blockchain and Web3 insights through an AI-powered chatbot.',
      technologies: ['Python', 'LangChain', 'DSPy', 'InfluxDB', 'Weaviate', 'RAGAS', 'Mixtral-13B', 'QLoRA', 'ORPO', 'AWS SageMaker'],
      githubUrl: '#',
      liveUrl: '#',
      image: 'https://c4.wallpaperflare.com/wallpaper/443/5/186/bot-cellphone-chat-bot-chatbot-wallpaper-preview.jpg',
      featured: false
    },
    {
      title: 'Item-Recommendation System',
      description: 'Built a large-scale item recommendation system for over 20M monthly users and 5B+ items by combining content-based filtering and neural network–based vector search to solve the cold-start problem.',
      technologies: ['Python', 'ALS/SVD', 'CuMF', 'Apache Airflow', 'Kubeflow', 'AWS EKS', 'Spark', 'Redshift', 'MLflow', 'Seldon Core', 'DynamoDB', 'Elasticsearch'],
      githubUrl: '#',
      liveUrl: '#',
      image: 'https://c0.wallpaperflare.com/preview/876/1004/860/shopping-online-e-commerce-fashion.jpg',
      featured: false
    },
    {
      title: 'MLOps Pipeline with MLFlow',
      description: 'Built a full MLOps pipeline on AWS using Amazon SageMaker Pipelines, ECS, ECR, Fargate, Lambda, API Gateway, CloudWatch, CodeBuild, and CodePipeline, supporting scalable data processing, model training, evaluation, registration, and deployment.',
      technologies: ['AWS SageMaker', 'ECS', 'ECR', 'Fargate', 'Lambda', 'API Gateway', 'CloudWatch', 'CodeBuild', 'CodePipeline', 'MLflow', 'Aurora Serverless', 'RDS MySQL', 'Docker', 'PrivateLink', 'IAM', 'Cognito'],
      githubUrl: '#',
      liveUrl: '#',
      image: 'https://c1.wallpaperflare.com/preview/722/538/350/interior-minimal-white-workspace-thumbnail.jpg',
      featured: false
    }
  ]

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Featured Projects
          </h2>
          <p className="text-lg text-white max-w-2xl mx-auto">
            A showcase of my machine learning and AI projects, from DeFi risk assessment to healthcare AI systems and large-scale data pipelines.
          </p>
        </motion.div>

        {/* All Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 mb-12">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-gray-800 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group"
            >
              {/* Project Image */}
              <div className="w-full h-64 bg-gray-800 relative overflow-hidden">
                <Image 
                  src={project.image}
                  alt={project.title}
                  width={600}
                  height={400}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/5 transition-colors duration-300"></div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-3">
                  {project.title}
                </h3>
                <p className="text-white mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-gray-700 text-white text-sm rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                {/* <div className="flex space-x-4">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 text-white hover:text-gray-300 transition-colors duration-200"
                  >
                    <Github size={18} />
                    <span className="text-sm font-medium">GitHub</span>
                  </a>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 text-white hover:text-gray-300 transition-colors duration-200"
                  >
                    <ExternalLink size={18} />
                    <span className="text-sm font-medium">Live Demo</span>
                  </a>
                </div> */}
              </div>
            </motion.div>
          ))}
        </div>

        {/* See More Projects Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <a
            href="https://github.com/ronaldtang"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-6 py-3 bg-gray-800 text-white font-semibold rounded-full hover:bg-gray-700 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
          >
            See More Projects
          </a>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects
