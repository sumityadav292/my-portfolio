import { motion } from "framer-motion";
import {
  FaGraduationCap,
  FaCode,
  FaLaptopCode,
  FaCheckCircle,
  FaUser,
  FaTools,
} from "react-icons/fa";

const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "React.js",
  "Tailwind CSS",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Git & GitHub",
  "C++",
  "PHP",
  "MySQL",
  "Vite",
  "Framer Motion",
];

const highlights = [
  {
    icon: <FaGraduationCap />,
    title: "Education",
    description: "B.Tech in Computer Science",
  },
  {
    icon: <FaLaptopCode />,
    title: "Stack",
    description: "Frontend UI & full-stack web apps",
  },
  {
    icon: <FaTools />,
    title: "Work Style",
    description: "Hands-on building, debugging & iteration",
  },
];

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="about-background-glow" aria-hidden="true" />

      <div className="about-container">
        <motion.div
          className="about-heading"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
        >
          <span className="about-eyebrow">
            <FaUser />
            ABOUT
          </span>

          <h2>About Me.</h2>

          <p>
            Background, development stack, and how I approach building for the web.
          </p>
        </motion.div>

        <motion.div
          className="about-main-card"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <div className="about-card-decoration" aria-hidden="true" />

          <div className="about-card-top">
            <div className="about-code-icon">
              <FaLaptopCode />
            </div>

            <span className="about-card-label">
              BACKGROUND <span>01 / 03</span>
            </span>
          </div>

          <h3>Building reliable, practical web applications.</h3>

          <p className="about-description">
            I'm <strong>Sumit Yadav</strong>, a Computer Science and
            Engineering graduate from RR Group of Institutions, affiliated
            with AKTU, Lucknow.
          </p>

          <p className="about-description">
            I build responsive websites and full-stack web applications
            using React.js, JavaScript, Node.js, and MongoDB—focusing on
            clean layout structure, fast load times, and straightforward
            user workflows.
          </p>

          <p className="about-description">
            Whether developing  websites or full-stack tools, I
            focus on readable code, cross-device responsiveness, and
            continuous improvement.
          </p>

          <div className="about-values">
            <div>
              <FaCheckCircle />
              <span>Clean, maintainable code</span>
            </div>
            <div>
              <FaCheckCircle />
              <span>Responsive across devices</span>
            </div>
            <div>
              <FaCheckCircle />
              <span>Performance-first builds</span>
            </div>
          </div>
        </motion.div>

        <div className="about-highlights">
          {highlights.map((item, index) => (
            <motion.div
              key={item.title}
              className="about-highlight-card"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
            >
              <div className="about-highlight-icon">{item.icon}</div>
              <h4>{item.title}</h4>
              <p>{item.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="about-skills-card"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
        >
          <div className="about-skills-heading">
            <div>
              <span className="about-skills-eyebrow">TECHNICAL STACK</span>
              <h3>Technologies I Work With</h3>
            </div>

            <FaCode className="about-skills-heading-icon" />
          </div>

          <div className="about-skill-list">
            {skills.map((skill) => (
              <span key={skill} className="about-skill-chip">
                <span className="about-skill-dot" />
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;