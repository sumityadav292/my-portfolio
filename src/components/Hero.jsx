import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedinIn,
  FaArrowRight,
  FaDownload,
  FaCode,
  FaLaptopCode,
  FaLayerGroup,
} from "react-icons/fa";
import profile from "../assets/sumit.png";

const skills = ["React.js", "JavaScript", "Node.js", "MongoDB"];

const CV_URL =
  "https://drive.google.com/uc?export=download&id=1A8eBcYoZO1VF0mUsESLUR3Rdo3ZQ2mJN";

const Hero = () => {
  return (
    <section className="hero-section" id="home">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-orb hero-orb-one" aria-hidden="true" />
      <div className="hero-orb hero-orb-two" aria-hidden="true" />

      <div className="hero-container">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          <div className="hero-availability">
            <span className="availability-dot" />
            Full-time roles
          </div>

          <p className="hero-eyebrow">
            <span className="hero-eyebrow-line" />
            SUMIT YADAV
          </p>

          <h1 className="hero-title">
            Sumit
            <span className="hero-title-highlight"> Yadav</span>
            <span className="hero-title-period">.</span>
          </h1>

          <div className="hero-role">
            <span className="hero-role-icon">
              <FaCode />
            </span>

            <span>Full-Stack Web Developer</span>

            <span className="hero-role-divider">/</span>

            <span className="hero-role-secondary">React.js</span>
          </div>

          <p className="hero-description">
            I build fast, responsive websites and web applications using
            React, JavaScript, Node.js, and MongoDB—focused on clear UI,
            reliable code, and practical business needs.
          </p>

          <div className="hero-skills">
            {skills.map((skill) => (
              <span key={skill} className="hero-skill-chip">
                {skill}
              </span>
            ))}
          </div>

          <div className="hero-actions">
            <a
              href={CV_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-cv-button"
              aria-label="Download Sumit Yadav's CV"
            >
              <span className="hero-cv-icon">
                <FaDownload />
              </span>

              <span className="hero-cv-text">
                <strong>Download CV</strong>
                <small>Resume &amp; background</small>
              </span>

              <FaArrowRight className="hero-cv-arrow" />
            </a>

            <a
              href="#contact"
              className="hero-button hero-button-secondary"
            >
              Get in Touch
              <FaLaptopCode />
            </a>
          </div>

          <div className="hero-socials">
            <span className="hero-social-label">Links</span>

            <a
              href="https://github.com/sumityadav292"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-link"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/sumit8887y/"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-link"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn />
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
        >
          <div className="hero-image-scene">
            <div className="hero-profile-card">
              <div className="hero-profile-top">
                <span className="profile-status">
                  <span className="availability-dot" />
                  PROFILE
                </span>

                <FaLayerGroup />
              </div>

              <div className="hero-image-frame">
                <img
                  src={profile}
                  alt="Sumit Yadav, Web Developer"
                  className="hero-profile-image"
                />
              </div>

              <div className="hero-profile-info">
                <span className="hero-profile-name">
                  Sumit Yadav
                </span>

                <span className="hero-profile-caption">
                  Web &amp; Full-Stack Developer
                </span>
              </div>

              <div className="hero-profile-footer">
                <span>
                  <FaCode />
                  React &amp; JS
                </span>

                <span>
                  <FaLaptopCode />
                  Node &amp; MongoDB
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <a href="#about" className="hero-scroll-indicator">
        <span className="hero-scroll-line" />
        About
      </a>
    </section>
  );
};

export default Hero;