'use client'

import { motion } from 'framer-motion'

const About = () => {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center space-y-8"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            About Me
          </h2>
          
          <div className="prose prose-lg max-w-none text-white">
            <p className="text-lg leading-relaxed">
               <strong>Ex-Amazon Machine Learning Engineer</strong> and <strong>LLM Specialist</strong> with expertise in <strong>end-to-end AI systems</strong>, <strong>recommendation engines</strong>, <strong>anomaly detection</strong>, and <strong>Generative AI</strong>.
               Proven success deploying <strong>scalable ML pipelines</strong> and <strong>vector search systems</strong> on <strong>AWS</strong>, driving measurable business impact including boosting sales and engagement at Amazon.
               Experienced in <strong>software development</strong> and <strong>system design</strong>, including <strong>microservices</strong>, <strong>serverless applications</strong>, and cloud-native SPAs built with <strong>React</strong>, <strong>FastAPI</strong>, <strong>Docker</strong>, and <strong>Kubernetes</strong>, with hands-on experience in <strong>MLOps</strong>, <strong>PySpark</strong>, and fine-tuning <strong>LLMs (QLoRA, DPO)</strong> for production at scale.
            </p>
          </div>

          {/* Key Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="text-center p-6 rounded-lg bg-gray-800 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="text-3xl font-bold text-white mb-2">9+</div>
              <div className="text-white">Years of Professional Experience</div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-center p-6 rounded-lg bg-gray-800 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="text-3xl font-bold text-white mb-2">6+</div>
              <div className="text-white">Years of Academic Excellence</div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="text-center p-6 rounded-lg bg-gray-800 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="text-3xl font-bold text-white mb-2">12+</div>
              <div className="text-white">Technologies Mastered</div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
