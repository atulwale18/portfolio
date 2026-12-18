import React from 'react';
import { motion } from 'framer-motion';
import { FaDownload, FaEye } from 'react-icons/fa';

const Resume: React.FC = () => {
  return (
    <section id="resume" className="py-20 px-6 max-w-5xl mx-auto">
      <motion.div 
        className="mb-14 text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">Resume</h2>
        <div className="h-1 w-20 bg-portfolio-accent rounded-full mx-auto"></div>
        <p className="mt-6 text-portfolio-text-muted">
          Review my experience and qualifications below, or download the full PDF.
        </p>
      </motion.div>

      <motion.div 
        className="bg-[#0d1117] rounded-xl border border-gray-800 p-8 shadow-2xl flex flex-col md:flex-row items-center gap-8 justify-between"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex-1 space-y-4 text-center md:text-left">
          <h3 className="text-2xl font-bold text-white">Atul Wale's Resume</h3>
          <p className="text-gray-400">
            A comprehensive overview of my DevOps training, hands-on cloud projects, and academic background in Electronics and Computer Science.
          </p>
          <div className="flex flex-wrap gap-2 justify-center md:justify-start pt-2">
            <span className="px-3 py-1 bg-[#161b22] text-xs text-portfolio-accent border border-gray-800 rounded">AWS</span>
            <span className="px-3 py-1 bg-[#161b22] text-xs text-portfolio-accent border border-gray-800 rounded">CI/CD</span>
            <span className="px-3 py-1 bg-[#161b22] text-xs text-portfolio-accent border border-gray-800 rounded">Kubernetes</span>
            <span className="px-3 py-1 bg-[#161b22] text-xs text-portfolio-accent border border-gray-800 rounded">Terraform</span>
          </div>
        </div>

        <div className="flex flex-col gap-4 w-full md:w-auto">
          {/* Note: Update href with actual resume PDF path once uploaded */}
          <a 
            href="/Atul_Wale_Cloud_DevOps_Resume.pdf" 
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 bg-portfolio-accent hover:bg-portfolio-accent-hover text-portfolio-bg font-bold py-4 px-8 rounded-lg transition-colors w-full md:w-64 text-lg"
          >
            <FaEye /> View Full Resume
          </a>
          <a 
            href="/Atul_Wale_Cloud_DevOps_Resume.pdf" 
            download
            className="flex items-center justify-center gap-3 bg-portfolio-card hover:bg-gray-800 text-white font-bold py-4 px-8 rounded-lg border border-gray-700 transition-colors w-full md:w-64 text-lg"
          >
            <FaDownload /> Download PDF
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default Resume;
