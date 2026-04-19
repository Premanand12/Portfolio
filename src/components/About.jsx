import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import GlassCard from './GlassCard';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="about-section" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">
            Software Engineer focused on practical full-stack solutions
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <GlassCard className="about-content-card">
            <p className="about-paragraph">
              I am Premanand K, a Software Engineer at App Innovation Technologies,
              working on full-stack development and product delivery. I enjoy building
              clean, reliable applications that are easy to maintain and scale.
            </p>
            <p className="about-paragraph">
              My engineering approach emphasizes problem-solving, continuous learning,
              and collaboration. I adapt quickly to new technologies and environments,
              and I value writing production-ready code with a strong focus on quality.
            </p>
            <p className="about-paragraph">
              I also have exposure to embedded and hardware-integrated work (including
              ESP32-based implementation experience), which complements my software
              background and strengthens my end-to-end system thinking.
            </p>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
