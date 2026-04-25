import { motion } from 'framer-motion';
import { useRef } from 'react';
import { FaLinkedin, FaEnvelope } from 'react-icons/fa';

const Hero = () => {
  const constraintsRef = useRef(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.2,
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const socialLinks = [
    { icon: FaLinkedin, href: 'https://www.linkedin.com/in/premanand-k-6a39901b3/', label: 'LinkedIn' },
    { icon: FaEnvelope, href: 'mailto:lekshmanan.premanand@gmail.com', label: 'Email' },
  ];

  return (
    <section ref={constraintsRef} className="hero">
      <div className="hero-background">
        <div className="gradient-orb orb-left"></div>
        <div className="gradient-orb orb-right"></div>
      </div>

      <div className="hero-container">
        <motion.div
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.p className="hero-greeting" variants={itemVariants}>
            Hello!
          </motion.p>

          <motion.h1 className="hero-name" variants={itemVariants}>
            I'm <span className="name-highlight">Premanand K</span>
          </motion.h1>

          <motion.div className="hero-title-badge" variants={itemVariants}>
            <span>SOFTWARE ENGINEER • FULL-STACK DEVELOPER</span>
          </motion.div>

          <motion.div className="hero-experience-badge" variants={itemVariants}>
            <span className="hero-experience-number">3+</span>
            <span className="hero-experience-text">Years of Experience</span>
          </motion.div>

          <motion.p className="hero-description" variants={itemVariants}>
            Software Engineer with 3+ years of hands-on full-stack development experience.
            I build scalable web applications, solve real-world product challenges, and
            continuously improve through practical engineering work.
          </motion.p>

          <motion.div className="hero-cta" variants={itemVariants}>
            <motion.a
              href="#projects"
              className="btn btn-primary cursor-hover"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View Highlights
            </motion.a>
            <motion.a
              href="https://www.linkedin.com/in/premanand-k-6a39901b3/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary cursor-hover"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View LinkedIn
            </motion.a>
          </motion.div>

          <motion.div
            className="hero-social"
            variants={itemVariants}
          >
            {socialLinks.map((social, index) => (
              <motion.a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link cursor-hover"
                aria-label={social.label}
                whileHover={{ scale: 1.2, y: -5 }}
                whileTap={{ scale: 0.9 }}
              >
                <social.icon />
              </motion.a>
            ))}
          </motion.div>

          <motion.div className="hero-divider" variants={itemVariants}>
            <div className="divider-line"></div>
            <div className="divider-circle"></div>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-image-wrapper"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="hero-image-container">
            <img 
              src="/Premanand-Updated.png" 
              alt="Premanand K - Software Engineer" 
              className="hero-image"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.parentElement.innerHTML = '<div class="hero-image-placeholder"><span>Premanand K</span></div>';
              }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
