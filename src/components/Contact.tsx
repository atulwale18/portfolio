import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Fallback mailto behavior
    window.location.href = `mailto:atulwale4@gmail.com?subject=Contact from ${formData.name}&body=${formData.message} (%0A%0AFrom: ${formData.email})`;
  };

  return (
    <section id="contact" className="py-20 px-6 max-w-5xl mx-auto">
      <motion.div 
        className="mb-14 text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">Get In Touch</h2>
        <div className="h-1 w-20 bg-portfolio-accent rounded-full mx-auto"></div>
        <p className="mt-6 text-portfolio-text-muted">
          I'm currently looking for new opportunities as a DevOps Engineer. Whether you have a question or just want to say hi, I'll try my best to get back to you!
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
        <motion.div 
          className="lg:col-span-2 space-y-8"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-start gap-4 text-portfolio-text">
            <div className="w-12 h-12 bg-[#161b22] rounded-full flex items-center justify-center text-portfolio-accent border border-gray-800 flex-shrink-0 shadow-lg">
              <FaEnvelope className="text-xl" />
            </div>
            <div>
              <p className="text-sm text-portfolio-text-muted">Primary Email</p>
              <a href="mailto:atulwale4@gmail.com" className="font-semibold hover:text-portfolio-accent transition-colors block mb-1">atulwale4@gmail.com</a>
              <p className="text-sm text-portfolio-text-muted mt-2">Secondary Email</p>
              <a href="mailto:atulwale1@gmail.com" className="font-semibold hover:text-portfolio-accent transition-colors block">atulwale1@gmail.com</a>
            </div>
          </div>
          
          <div className="flex items-center gap-4 text-portfolio-text">
            <div className="w-12 h-12 bg-[#161b22] rounded-full flex items-center justify-center text-portfolio-accent border border-gray-800 flex-shrink-0 shadow-lg">
              <FaPhoneAlt className="text-xl" />
            </div>
            <div>
              <p className="text-sm text-portfolio-text-muted">Phone</p>
              <a href="tel:+917820946531" className="font-semibold hover:text-portfolio-accent transition-colors">+91 78209 46531</a>
            </div>
          </div>

          <div className="flex items-center gap-4 text-portfolio-text">
            <div className="w-12 h-12 bg-[#161b22] rounded-full flex items-center justify-center text-portfolio-accent border border-gray-800 flex-shrink-0 shadow-lg">
              <FaMapMarkerAlt className="text-xl" />
            </div>
            <div>
              <p className="text-sm text-portfolio-text-muted">Location</p>
              <p className="font-semibold">Sangli, Maharashtra</p>
            </div>
          </div>

          <div className="pt-6 border-t border-gray-800">
            <p className="text-sm text-portfolio-text-muted mb-4">Connect with me on Social Media</p>
            <div className="flex gap-4">
              <a href="https://github.com/atulwale18" target="_blank" rel="noreferrer" className="w-12 h-12 bg-[#161b22] hover:bg-portfolio-accent hover:text-portfolio-bg rounded-full flex items-center justify-center transition-all duration-300 text-white border border-gray-800 shadow-lg hover:scale-110">
                <FaGithub className="text-2xl" />
              </a>
              <a href="https://linkedin.com/in/atulwale18" target="_blank" rel="noreferrer" className="w-12 h-12 bg-[#161b22] hover:bg-portfolio-accent hover:text-portfolio-bg rounded-full flex items-center justify-center transition-all duration-300 text-white border border-gray-800 shadow-lg hover:scale-110">
                <FaLinkedin className="text-2xl" />
              </a>
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="lg:col-span-3 bg-[#0d1117] p-8 rounded-xl border border-gray-800 shadow-2xl relative overflow-hidden"
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-portfolio-accent/5 rounded-full blur-3xl -z-10"></div>
          
          <h3 className="text-2xl font-bold text-white mb-6">Send Me a Message</h3>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label htmlFor="name" className="text-sm text-gray-400 font-medium">Your Name</label>
                <input 
                  type="text" 
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-[#161b22] border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-portfolio-accent focus:ring-1 focus:ring-portfolio-accent transition-colors"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-1">
                <label htmlFor="email" className="text-sm text-gray-400 font-medium">Your Email</label>
                <input 
                  type="email" 
                  id="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-[#161b22] border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-portfolio-accent focus:ring-1 focus:ring-portfolio-accent transition-colors"
                  placeholder="john@example.com"
                />
              </div>
            </div>
            
            <div className="space-y-1">
              <label htmlFor="message" className="text-sm text-gray-400 font-medium">Message</label>
              <textarea 
                id="message"
                required
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="w-full bg-[#161b22] border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-portfolio-accent focus:ring-1 focus:ring-portfolio-accent transition-colors resize-none"
                placeholder="I have a job opportunity for you..."
              ></textarea>
            </div>
            
            <button 
              type="submit"
              className="flex items-center justify-center gap-2 bg-portfolio-accent hover:bg-portfolio-accent-hover text-portfolio-bg font-bold py-4 px-8 rounded-lg transition-all w-full hover:scale-[1.02] shadow-lg mt-2"
            >
              <FaPaperPlane /> Send Message
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
