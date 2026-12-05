import { motion } from "framer-motion";
import {
  FaExternalLinkAlt,
  FaAward,
  FaCertificate,
  FaCheckCircle,
} from "react-icons/fa";

import deloitte from "../assets/Deloitte.png";
import edureka from "../assets/edureka.png";
import udemy from "../assets/Udemy.png";
import Claude from "../assets/Claude.png";
import trainx from "../assets/TrainX.png";
import nettech from "../assets/Sumit nettech.png";

const certificates = [
  {
    id: 1,
    title: "Professional Certification",
    issuer: "Edureka",
    link: "https://drive.google.com/file/d/1Y9GMd_KpHKa2mJe5GhHLUs8Uk2yGJbbX/view?usp=drive_link",
    img: edureka,
    number: "01",
  },
  {
    id: 2,
    title: "Data Structure and Algorithm",
    issuer: "TrainX",
    link: "https://drive.google.com/file/d/1dz_nawZPeEiMN8R5nyPMOQFkpulAZb1Z/view?usp=sharing",
    img: trainx,
    number: "02",
  },
  {
    id: 3,
    title: "Online Learning Certification",
    issuer: "Udemy",
    link: "https://drive.google.com/file/d/12XIcc2BbyIH6QHjGn9ad8EEOR9gC4ORk/view?usp=drive_link",
    img: udemy,
    number: "03",
  },
  {
    id: 4,
    title: "Professional Development",
    issuer: "Deloitte",
    link: "https://drive.google.com/file/d/1S3R86HdeZKjsKyxM9pLYpBpaJjAnDs4i/view?usp=drive_link",
    img: deloitte,
    number: "04",
  },
  {
    id: 5,
    title: "Web Development Internship",
    issuer: "NetTech India",
    link: "https://drive.google.com/file/d/1lGqFqT8m26Kp1nfkMJFgTfYi_grqMFpY/view?usp=sharing",
    img: nettech,
    number: "05",
  },
  {
    id: 6,
    title: "AI Learning Certification",
    issuer: "Claude",
    link: "https://drive.google.com/file/d/1vrAc7sQc-A-KzGfOY0tqfVOM_V5vd8gi/view?usp=drivesdk",
    img: Claude,
    number: "06",
  },
];

const Certificates = () => {
  return (
    <section id="certificates" className="certificates-section">
      <div className="certificates-glow certificates-glow-one" />
      <div className="certificates-glow certificates-glow-two" />

      <div className="certificates-container">
        <motion.div
          className="certificates-heading"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
        >
          <span className="certificates-eyebrow">
            <FaAward />
            CREDENTIALS
          </span>

          <h2>Certificates.</h2>

          <p>
            Courses, internships, and technical certifications completed.
          </p>

          <div className="certificates-count">
            <FaAward />
            <span>
              <strong>{certificates.length}</strong> Verified Credentials
            </span>
          </div>
        </motion.div>

        <div className="certificates-grid">
          {certificates.map((cert, index) => (
            <motion.article
              key={cert.id}
              className="certificate-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.4,
                delay: (index % 3) * 0.08,
              }}
            >
              <div className="certificate-preview">
                <div className="certificate-preview-top">
                  <span className="certificate-number">
                    {cert.number}
                  </span>

                  <span className="certificate-preview-icon">
                    <FaCertificate />
                  </span>
                </div>

                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="certificate-image-link"
                  aria-label={`Open ${cert.issuer} certificate`}
                >
                  <img
                    src={cert.img}
                    alt={`${cert.issuer} certificate`}
                    className="certificate-image"
                    loading="lazy"
                  />

                  <span className="certificate-image-overlay">
                    <FaExternalLinkAlt />
                    Open Document
                  </span>
                </a>
              </div>

              <div className="certificate-card-content">
                <span className="certificate-verified-label">
                  <FaCheckCircle />
                  VERIFIED
                </span>

                <h3>{cert.title}</h3>

                <p className="certificate-issuer">
                  Issued by <strong>{cert.issuer}</strong>
                </p>

                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="certificate-view-button"
                >
                  View Certificate
                  <FaExternalLinkAlt />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="certificates-footer-note">
          <FaAward />
          <span>Continuous coursework and hands-on engineering practice.</span>
        </div>
      </div>
    </section>
  );
};

export default Certificates;