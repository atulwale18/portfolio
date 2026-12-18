import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  const [typedText, setTypedText] = useState('');
  const fullText = "cat about_me.txt";
  const [isTypingComplete, setIsTypingComplete] = useState(false);

  useEffect(() => {
    let currentText = '';
    let i = 0;
    
    // Slight delay before typing starts
    const startDelay = setTimeout(() => {
      const interval = setInterval(() => {
        if (i < fullText.length) {
          currentText += fullText[i];
          setTypedText(currentText);
          i++;
        } else {
          clearInterval(interval);
          setTimeout(() => setIsTypingComplete(true), 400); // Wait a beat before showing output
        }
      }, 100);
      return () => clearInterval(interval);
    }, 1000);

    return () => clearTimeout(startDelay);
  }, []);

  return (
    <section id="about" className="py-20 px-6 max-w-5xl mx-auto">
      <motion.div 
        className="mb-10"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">About Me</h2>
        <div className="h-1 w-20 bg-portfolio-accent rounded-full"></div>
      </motion.div>

      <motion.div 
        className="bg-[#0d1117] rounded-xl border border-gray-800 shadow-2xl overflow-hidden font-mono text-sm md:text-base"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        {/* Terminal Header */}
        <div className="bg-[#161b22] px-4 py-3 flex items-center gap-2 border-b border-gray-800">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
          <div className="flex-1 text-center text-gray-400 text-xs">
            atul@ubuntu: ~/portfolio
          </div>
        </div>

        {/* Terminal Content */}
        <div className="p-6 text-gray-300 space-y-4 min-h-[300px]">
          <p>
            <span className="text-portfolio-accent font-bold">atul@ubuntu:~$</span> {typedText}
            {!isTypingComplete && <span className="animate-pulse bg-gray-400 w-2 h-4 inline-block align-middle ml-1"></span>}
          </p>
          
          {isTypingComplete && (
            <motion.div 
              className="pl-4 text-portfolio-text space-y-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <p>
                I'm <span className="font-bold text-white">Atul Wale</span>, an upcoming <span className="text-portfolio-accent">B.Tech graduate</span> specializing in Electronics and Computer Science, with a relentless passion for Cloud Architecture, Site Reliability Engineering, and Infrastructure Automation.
              </p>
              <p>
                I engineer highly available, fault-tolerant, and secure infrastructure. My technical toolkit spans the entire DevOps lifecycle—from provisioning immutable Infrastructure as Code (IaC) with <span className="text-portfolio-accent">Terraform</span> and configuring servers with <span className="text-portfolio-accent">Ansible</span>, to orchestrating containerized microservices using <span className="text-portfolio-accent">Docker</span> and <span className="text-portfolio-accent">Kubernetes</span> on <span className="text-portfolio-accent">AWS</span>.
              </p>
              <p>
                I thrive on building robust <span className="text-portfolio-accent">CI/CD pipelines</span> using Jenkins that eliminate manual toil, reduce deployment times from hours to minutes, and enforce strict testing gates. I am driven by the core philosophy of continuous integration, continuous delivery, and continuous improvement.
              </p>
              <p>
                Beyond just deploying code, I focus heavily on <span className="text-portfolio-accent">Observability</span> and <span className="text-portfolio-accent">Security</span>. I believe in writing infrastructure that is secure by design, easily monitored, and capable of auto-healing. My background allows me to seamlessly bridge the gap between software development teams and IT operations, acting as a catalyst for faster, safer product releases.
              </p>
              <p>
                Whether I am debugging complex networking issues in a VPC, writing custom Bash/Python automation scripts, or optimizing Kubernetes pod deployments, I approach every challenge with a problem-solving mindset and a commitment to operational excellence.
              </p>
              <p className="mt-6">
                <span className="text-portfolio-accent font-bold">atul@ubuntu:~$</span> <span className="animate-pulse bg-gray-400 w-2 h-4 inline-block align-middle ml-1"></span>
              </p>
            </motion.div>
          )}
        </div>
      </motion.div>
    </section>
  );
};

export default About;
