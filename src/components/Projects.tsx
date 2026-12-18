import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaExternalLinkAlt } from 'react-icons/fa';
import cicdPipelineImg from '../assets/projects/cicd-pipeline.jpg';
import awsThreeTierImg from '../assets/projects/aws-three-tier.jpg';
import eksKubernetesImg from '../assets/projects/eks-kubernetes.jpg';
import terraformIacImg from '../assets/projects/terraform-iac.jpg';
import dockerMultiContainerImg from '../assets/projects/docker-multicontainer.jpg';
import aiAtsScorerImg from '../assets/projects/ai-ats-scorer.jpg';
import aiBloodDonorImg from '../assets/projects/ai-blood-donor.jpg';

const projects = [
  {
    id: 1,
    title: "End-to-End CI/CD Pipeline for Three-Tier Application",
    category: "CI/CD",
    image: cicdPipelineImg,
    tech: ["Jenkins", "GitHub", "Docker", "Kubernetes", "Terraform", "AWS EKS"],
    description: "Built an end-to-end CI/CD pipeline and automated AWS infrastructure provisioning for deploying a three-tier application on Amazon EKS.",
    link: "#"
  },
  {
    id: 2,
    title: "AWS Three-Tier Architecture Deployment",
    category: "Cloud",
    image: awsThreeTierImg,
    tech: ["AWS EC2", "VPC", "RDS", "IAM", "Route 53", "Security Groups"],
    description: "Designed and deployed a secure three-tier application architecture on AWS with high-availability cloud networking.",
    link: "#"
  },
  {
    id: 3,
    title: "Kubernetes Deployment on Amazon EKS",
    category: "Containers",
    image: eksKubernetesImg,
    tech: ["AWS EKS", "eksctl", "kubectl", "Deployments", "Services", "PVs"],
    description: "Created and managed an Amazon EKS cluster, deploying applications with rolling updates, scaling, and persistent storage.",
    link: "#"
  },
  {
    id: 4,
    title: "Infrastructure Automation using Terraform",
    category: "Automation",
    image: terraformIacImg,
    tech: ["Terraform", "IaC", "AWS EC2", "VPC", "Security Groups"],
    description: "Provisioned AWS resources using Infrastructure as Code (IaC) with reusable Terraform configurations for consistent deployments.",
    link: "#"
  },
  {
    id: 5,
    title: "Dockerized Multi-Container App Deployment",
    category: "Docker",
    image: dockerMultiContainerImg,
    tech: ["Docker", "Docker Compose", "Docker Hub", "Amazon ECR"],
    description: "Containerized frontend and backend applications, publishing images to Docker Hub and Amazon ECR for consistent runtime environments.",
    link: "#"
  },
  {
    id: 6,
    title: "AI ATS Resume Scorer",
    category: "Docker",
    image: aiAtsScorerImg,
    tech: ["Docker", "Python", "GenAI", "Streamlit"],
    description: "Containerized an AI-powered application to evaluate resumes against job descriptions and calculate ATS scores.",
    link: "#"
  },
  {
    id: 7,
    title: "AI-Powered Blood Donor Finder",
    category: "Docker",
    image: aiBloodDonorImg,
    tech: ["Docker", "Machine Learning", "Python"],
    description: "Dockerized an intelligent system designed to connect blood donors with recipients efficiently using AI.",
    link: "https://ai-powered-blood-donor-finder.vercel.app/"
  }
];

const categories = ["All", "Cloud", "CI/CD", "Containers", "Docker", "Automation"];

const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects = projects.filter(project => 
    activeFilter === "All" || project.category === activeFilter
  );

  return (
    <section id="projects" className="py-20 px-6 max-w-6xl mx-auto">
      <motion.div 
        className="mb-10 text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">Projects</h2>
        <div className="h-1 w-20 bg-portfolio-accent rounded-full mx-auto mb-8"></div>
        
        {/* Filter Bar */}
        <div className="flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeFilter === category 
                ? 'bg-portfolio-accent text-portfolio-bg shadow-[0_0_15px_rgba(6,182,212,0.4)]' 
                : 'bg-portfolio-card text-gray-400 hover:text-white border border-gray-800 hover:border-gray-600'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </motion.div>

      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8 min-h-[400px]">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => {
            const hasLink = project.link !== "#";
            const cardProps = {
              layout: true,
              initial: { opacity: 0, scale: 0.8 },
              animate: { opacity: 1, scale: 1 },
              exit: { opacity: 0, scale: 0.8 },
              transition: { duration: 0.4 },
              className: `bg-[#0d1117] rounded-xl border border-gray-800 overflow-hidden group hover:border-portfolio-accent hover:shadow-[0_0_25px_rgba(6,182,212,0.15)] transition-all duration-300 flex flex-col ${hasLink ? 'cursor-pointer block' : ''}`,
            };

            const cardContent = (
              <>
                {/* Project Architecture / Preview Image */}
                <div className="aspect-video w-full bg-[#161b22] border-b border-gray-800 relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d1117]/75 via-transparent to-transparent pointer-events-none"></div>
                  <span className="absolute top-3 left-3 text-xs font-mono bg-[#0a0f1c]/85 backdrop-blur-sm text-portfolio-accent px-2.5 py-1 rounded-full border border-portfolio-accent/30">
                    {project.category}
                  </span>
                  {hasLink && (
                    <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 text-xs font-semibold bg-portfolio-accent text-portfolio-bg px-2.5 py-1 rounded-full shadow-lg">
                      Live Demo <FaExternalLinkAlt className="text-[10px]" />
                    </span>
                  )}
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-portfolio-accent transition-colors">
                    {project.id}️⃣ {project.title}
                  </h3>
                  <p className="text-portfolio-text-muted mb-4 flex-1">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.tech.map(t => (
                      <span key={t} className="text-xs bg-[#161b22] text-portfolio-accent px-2 py-1 rounded border border-gray-700">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </>
            );

            return hasLink ? (
              <motion.a
                key={project.id}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                {...cardProps}
              >
                {cardContent}
              </motion.a>
            ) : (
              <motion.div key={project.id} {...cardProps}>
                {cardContent}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};

export default Projects;
