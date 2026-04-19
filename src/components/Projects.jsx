import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import GlassCard from './GlassCard';
import { FaExternalLinkAlt } from 'react-icons/fa';

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const projects = [
    {
      title: 'Pocket',
      description: 'Served as a Backend Engineer, designing and building scalable APIs while contributing to a .NET Core Razor full-stack application with optimized content delivery and performance.',
      tech: ['.NET Core', 'Razor', 'Backend APIs', 'Full-Stack Development'],
      demo: 'https://www.getpocket.app/',
      image: 'https://img.freepik.com/free-vector/app-development-concept-illustration_114360-5164.jpg',
    },
    {
      title: 'Qliq1s',
      description: 'Worked as a Backend Engineer, building robust APIs and supporting a .NET Core Razor full-stack application focused on speed, stability, and maintainability.',
      tech: ['.NET Core', 'Razor', 'API Development', 'Performance Optimization'],
      demo: 'https://play.google.com/store/apps/details?id=com.qliq1&pli=1',
      image: 'https://img.freepik.com/free-vector/mobile-app-development-concept_23-2148684987.jpg',
      color: 'linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%)',
    },
    {
      title: 'Actavivo',
      description: 'Contributed as a React full-stack developer to a team communication and social media platform, delivering scalable features and intuitive, user-centered workflows.',
      tech: ['React', 'Full-Stack Development', 'Social Platform', 'Team Collaboration App'],
      demo: 'https://actavivo.com/',
      image: 'https://auth.actavivo.com/css/actavivopublicicon.png',
      color: 'linear-gradient(135deg, #22c55e 0%, #14b8a6 100%)',
    },
    {
      title: 'RealityWorksAI',
      description: 'Worked as a Frontend Engineer, building and refining interfaces with Next.js while integrating seamlessly with NestJS backend services.',
      tech: ['Next.js', 'NestJS', 'Frontend Engineering', 'AI Product UI'],
      demo: 'https://tutorpatient.com/',
      image: 'https://img.freepik.com/premium-photo/ai-artificial-intelligence-future-technology-icon-design_749601-5162.jpg',
      color: 'linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)',
    },
    {
      title: 'Theaterly – Full Movie Ticket Booking App',
      description: 'Built a complete React-based movie ticket booking SPA with dynamic movie discovery, detailed show information, real-time seat selection, secure authentication, and a mobile-optimized booking journey.',
      tech: ['React', 'React Router', 'Context API', 'CSS Modules / Tailwind', 'Firebase / Mock APIs'],
      demo: null,
      image: 'https://img.freepik.com/free-vector/online-cinema-concept_23-2148609687.jpg',
      color: 'linear-gradient(135deg, #f97316 0%, #ef4444 100%)',
    },
  ];

  return (
    <section id="projects" className="projects-section" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <h2 className="section-title">Experience Highlights</h2>
          <p className="section-subtitle">
            Projects and products I have contributed to across backend, frontend, and full-stack roles
          </p>
        </motion.div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <GlassCard key={index} delay={index * 0.2} className="project-card">
              <div className="project-image-wrapper">
                <div 
                  className="project-image-overlay"
                  style={{ background: project.color }}
                >
                  {project.image ? (
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="project-image"
                    />
                  ) : (
                    <div className="project-placeholder">
                      <span className="project-placeholder-text">{project.title.charAt(0)}</span>
                    </div>
                  )}
                </div>
                <div className="project-overlay">
                  <motion.a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link cursor-hover"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    aria-label="Demo"
                  >
                    <FaExternalLinkAlt />
                  </motion.a>
                </div>
              </div>
              <div className="project-content">
                <h3 className="project-title">
                  {project.demo ? (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-title-link cursor-hover"
                    >
                      {project.title}
                    </a>
                  ) : (
                    project.title
                  )}
                </h3>
                <p className="project-description">{project.description}</p>
                {project.aiFeatures && (
                  <div className="project-ai">
                    <span className="ai-badge">AI Stack</span>
                    <ul className="project-ai-list">
                      {project.aiFeatures.map((feature, featureIndex) => (
                        <li key={featureIndex}>{feature}</li>
                      ))}
                    </ul>
                  </div>
                )}
                <div className="project-tech">
                  {project.tech.map((tech, techIndex) => (
                    <span key={techIndex} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
