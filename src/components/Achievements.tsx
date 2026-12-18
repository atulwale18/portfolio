import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaCheckCircle, FaFileAlt, FaExternalLinkAlt, FaChevronDown, FaChevronUp } from 'react-icons/fa';
import { SiGooglecloud } from 'react-icons/si';

const certifications = [
  {
    title: "AWS Solutions Architecture Job Simulation",
    url: ""
  },
  {
    title: "Google Cloud Agentic AI Day",
    url: "https://certificate.hack2skill.com/legacy/2025H2S06AID-I28853"
  },
  {
    title: "Core Java with AI (Internshala)",
    url: "https://trainings.internshala.com/verify_certificate/?certificate_code=f2sxat216qu"
  },
  {
    title: "Tata GenAI Powered Data Analytics",
    url: "https://d8it4huxumps7.cloudfront.net/lambda-pdfs/story-images/205691a9-48bb-424a-a1bc-9899f604374d.jpg"
  },
  {
    title: "Udemy Course Certification",
    url: "https://www.udemy.com/certificate/UC-9ebed24b-8775-412c-a28f-674d5d9b0b44/"
  },
  {
    title: "Adobe India Hackathon",
    url: ""
  }
];

const publications = [
  {
    title: "Smart Dustbin: Waste Segregation (Dry & Wet)",
    url: "https://www.irjmets.com/upload_newfiles/irjmets70600152639/paper_file/irjmets70600152639.pdf"
  },
  {
    title: "AI Powered Blood Donor Finder System",
    url: "https://www.irjet.net/archives/V13/i4/IRJET-V13I04225.pdf"
  }
];

const GOOGLE_CLOUD_PROFILE_URL = "https://www.skills.google/public_profiles/52612569-d459-4d28-aa40-64ee8b6a76f5";

const googleCloudBadges = [
  {
    id: "15813628",
    title: "Skills Boost Arcade Trivia May 2025 Week 4",
    earned: "May 16, 2025",
    url: `${GOOGLE_CLOUD_PROFILE_URL}/badges/15813628`,
    img: "https://cdn.qwiklabs.com/ODswyMpJmi3NJStSgsI8HTdD6JGFBsQS9lZgRnSrpXU%3D",
  },
  {
    id: "15482218",
    title: "Level 3: The Arcade Quiz",
    earned: "May 2, 2025",
    url: `${GOOGLE_CLOUD_PROFILE_URL}/badges/15482218`,
    img: "https://cdn.qwiklabs.com/BN3G1MCf6KeXRnM0uW%2BOEedwTycB%2FAbqkzujIq7kjyc%3D",
  },
  {
    id: "15366530",
    title: "Digital Transformation with Google Cloud",
    earned: "Apr 29, 2025",
    url: `${GOOGLE_CLOUD_PROFILE_URL}/badges/15366530`,
    img: "https://cdn.qwiklabs.com/Cy%2ByNrCB45x%2B45f0JOF02vxfu6ApO7NnVVCfQ7lEMto%3D",
  },
  {
    id: "15356613",
    title: "Exploring Data Transformation with Google Cloud",
    earned: "Apr 28, 2025",
    url: `${GOOGLE_CLOUD_PROFILE_URL}/badges/15356613`,
    img: "https://cdn.qwiklabs.com/cjGVnoF%2FOdfhTVoDqKjUZhwt7oXFDcBmdki6VS4jkUk%3D",
  },
  {
    id: "15356520",
    title: "Modernize Infrastructure and Applications with Google Cloud",
    earned: "Apr 28, 2025",
    url: `${GOOGLE_CLOUD_PROFILE_URL}/badges/15356520`,
    img: "https://cdn.qwiklabs.com/BeKjUsZkcRGxG2PStnNoJX%2BSvpI7wBCiahkcZNDkzis%3D",
  },
  {
    id: "15356037",
    title: "Scaling with Google Cloud Operations",
    earned: "Apr 28, 2025",
    url: `${GOOGLE_CLOUD_PROFILE_URL}/badges/15356037`,
    img: "https://cdn.qwiklabs.com/W89TjRQ0%2BJ9BS4kVQc3tqjJJrG20hbP3qIh5y6qegOM%3D",
  },
  {
    id: "15355581",
    title: "Innovating with Google Cloud Artificial Intelligence",
    earned: "Apr 28, 2025",
    url: `${GOOGLE_CLOUD_PROFILE_URL}/badges/15355581`,
    img: "https://cdn.qwiklabs.com/DfNbkdIErZIilpbe66kzitVluNR1DVXj767lhkufQAg%3D",
  },
  {
    id: "15355108",
    title: "Trust and Security with Google Cloud",
    earned: "Apr 28, 2025",
    url: `${GOOGLE_CLOUD_PROFILE_URL}/badges/15355108`,
    img: "https://cdn.qwiklabs.com/40DWgR6ckA%2FXi0LsQN8eB%2FkNoiWgT0TxC6GTa00d%2Bj0%3D",
  },
  {
    id: "15353872",
    title: "Skills Boost Arcade Trivia April 2025 Week 1",
    earned: "Apr 28, 2025",
    url: `${GOOGLE_CLOUD_PROFILE_URL}/badges/15353872`,
    img: "https://cdn.qwiklabs.com/4TgLspHEVdqP2LJrImHI7PC1kkXWOULFJlgtZcf1%2Fwk%3D",
  },
  {
    id: "15305196",
    title: "Level 2: Cloud Infrastructure & API Essentials",
    earned: "Apr 27, 2025",
    url: `${GOOGLE_CLOUD_PROFILE_URL}/badges/15305196`,
    img: "https://cdn.qwiklabs.com/FKrhZAdvw23eYOyMfbqfVvKsaMa1B03s1h4YVvN%2FpK8%3D",
  },
  {
    id: "15250911",
    title: "Skills Boost Arcade Trivia April 2025 Week 4",
    earned: "Apr 25, 2025",
    url: `${GOOGLE_CLOUD_PROFILE_URL}/badges/15250911`,
    img: "https://cdn.qwiklabs.com/UYPfDdQxwPNkIwfrCW4X1yNxP94DvqxwyArN%2BLudSak%3D",
  },
  {
    id: "15249579",
    title: "Skills Boost Arcade Trivia April 2025 Week 3",
    earned: "Apr 25, 2025",
    url: `${GOOGLE_CLOUD_PROFILE_URL}/badges/15249579`,
    img: "https://cdn.qwiklabs.com/BXHXI1msMYumWiBXH1sw%2FATLvUZDOCmRP%2Bv6jA3B4Jg%3D",
  },
];

const Achievements: React.FC = () => {
  const [showAllBadges, setShowAllBadges] = useState(false);
  const visibleBadges = showAllBadges ? googleCloudBadges : googleCloudBadges.slice(0, 6);

  return (
    <section id="achievements" className="py-20 px-6 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        
        {/* Certifications */}
        <div>
          <motion.div 
            className="mb-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-bold text-white mb-2">Certifications</h2>
            <div className="h-1 w-16 bg-portfolio-accent rounded-full"></div>
          </motion.div>

          <div className="space-y-4">
            {certifications.map((cert, index) => {
              const content = (
                <>
                  <FaCheckCircle className="text-portfolio-accent text-xl flex-shrink-0" />
                  <span className={`text-portfolio-text font-medium ${cert.url ? 'group-hover:text-portfolio-accent transition-colors' : ''}`}>
                    {cert.title}
                  </span>
                </>
              );

              const motionProps = {
                className: `bg-portfolio-card p-4 rounded-lg border border-gray-800 flex items-center gap-4 hover:border-portfolio-accent transition-colors ${cert.url ? 'group block cursor-pointer' : ''}`,
                initial: { opacity: 0, x: -20 },
                whileInView: { opacity: 1, x: 0 },
                viewport: { once: true },
                transition: { duration: 0.4, delay: index * 0.1 }
              };

              return cert.url ? (
                <motion.a 
                  key={cert.title}
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  {...motionProps}
                >
                  {content}
                </motion.a>
              ) : (
                <motion.div key={cert.title} {...motionProps}>
                  {content}
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Publications */}
        <div>
          <motion.div 
            className="mb-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-bold text-white mb-2">Research Publications</h2>
            <div className="h-1 w-16 bg-portfolio-accent rounded-full"></div>
          </motion.div>

          <div className="space-y-4">
            {publications.map((pub, index) => (
              <motion.a 
                href={pub.url}
                target="_blank"
                rel="noopener noreferrer"
                key={index}
                className="bg-portfolio-card p-4 rounded-lg border border-gray-800 flex items-center gap-4 hover:border-portfolio-accent transition-colors group block cursor-pointer"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <FaFileAlt className="text-portfolio-accent text-xl flex-shrink-0" />
                <span className="text-portfolio-text font-medium group-hover:text-portfolio-accent transition-colors">{pub.title}</span>
              </motion.a>
            ))}
          </div>
        </div>

      </div>

      {/* Google Cloud Skill Badges */}
      <div className="mt-20">
        <motion.div
          className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <div className="flex flex-wrap items-center gap-3 mb-2">
              <SiGooglecloud className="text-3xl text-portfolio-accent" />
              <h2 className="text-3xl font-bold text-white">Google Cloud Skill Badges</h2>
              <span className="text-xs font-mono bg-portfolio-accent/10 text-portfolio-accent border border-portfolio-accent/30 px-2.5 py-1 rounded-full">
                {googleCloudBadges.length} Verified
              </span>
            </div>
            <div className="h-1 w-20 bg-portfolio-accent rounded-full"></div>
          </div>

          <a
            href={GOOGLE_CLOUD_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-portfolio-accent hover:text-white bg-[#161b22] hover:bg-gray-800 border border-gray-800 hover:border-portfolio-accent px-4 py-2.5 rounded-lg transition-colors self-start sm:self-auto"
          >
            View Public Profile <FaExternalLinkAlt className="text-xs" />
          </a>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleBadges.map((badge, index) => (
            <motion.a
              key={badge.id}
              href={badge.url}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-portfolio-card p-4 rounded-xl border border-gray-800 hover:border-portfolio-accent hover:shadow-[0_0_15px_rgba(6,182,212,0.2)] transition-all duration-300 flex items-center gap-4 group"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: (index % 6) * 0.05 }}
            >
              <div className="w-16 h-16 rounded-lg bg-white p-1.5 flex-shrink-0 flex items-center justify-center overflow-hidden">
                <img
                  src={badge.img}
                  alt={badge.title}
                  loading="lazy"
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-semibold text-white group-hover:text-portfolio-accent transition-colors line-clamp-2">
                  {badge.title}
                </h3>
                <p className="text-xs text-gray-400 mt-1">Earned {badge.earned}</p>
                <span className="inline-flex items-center gap-1 text-xs text-portfolio-accent mt-2 opacity-80 group-hover:opacity-100">
                  Verify Badge <FaExternalLinkAlt className="text-[10px]" />
                </span>
              </div>
            </motion.a>
          ))}
        </div>

        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => setShowAllBadges((prev) => !prev)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-portfolio-card hover:bg-gray-800 text-white font-medium border border-gray-700 hover:border-portfolio-accent transition-colors"
          >
            {showAllBadges ? (
              <>
                Show Fewer Badges <FaChevronUp className="text-xs text-portfolio-accent" />
              </>
            ) : (
              <>
                Show All {googleCloudBadges.length} Badges <FaChevronDown className="text-xs text-portfolio-accent" />
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
