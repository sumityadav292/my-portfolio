import { motion } from "framer-motion";
import {
  FaExternalLinkAlt,
  FaGithub,
  FaReact,
  FaCloudSun,
  FaUsers,
  FaCheckCircle,
  FaLaptopCode,
  FaFilm,
  FaTachometerAlt,
  FaFolderOpen,
} from "react-icons/fa";

const projects = [
  {
    id: 1,
    number: "01",
    title: "Personal Portfolio",
    category: "PORTFOLIO WEBSITE",
    desc: "A responsive developer portfolio built with React and Tailwind CSS to showcase web development work and technical skills.",
    link: "https://sumityadavportfolio1.netlify.app/",
    tech: ["React.js", "Tailwind CSS", "Framer Motion"],
    icon: <FaLaptopCode />,
    color: "purple",
    github: "",
  },
  {
    id: 2,
    number: "02",
    title: "Movie Clone",
    category: "WEB APPLICATION",
    desc: "A responsive movie browsing web application with structured catalog layouts and clean media presentation.",
    link: "https://movieclonesumit.vercel.app/",
    tech: ["Web Development", "Responsive UI"],
    icon: <FaFilm />,
    color: "cyan",
    github: "",
  },
  {
    id: 3,
    number: "03",
    title: "SpeedTest Pro",
    category: "NETWORK UTILITY",
    desc: "An internet speed testing web tool built to measure connection speed and display clear network metrics.",
    link: "https://speed-checker-sy.netlify.app/",
    tech: ["React.js", "Vite", "Network Testing"],
    icon: <FaTachometerAlt />,
    color: "pink",
    github: "",
  },
  {
    id: 4,
    number: "04",
    title: "Student Information System",
    category: "CRUD APPLICATION",
    desc: "A browser-based student record manager supporting adding, editing, searching, and deleting records via localStorage.",
    link: "https://sumityadavproj.netlify.app/",
    tech: ["HTML", "CSS", "JavaScript", "localStorage"],
    icon: <FaUsers />,
    color: "purple",
    github: "",
  },
  {
    id: 5,
    number: "05",
    title: "Weather App",
    category: "API APPLICATION",
    desc: "A live weather lookup application fetching real-time forecast data with responsive layout support.",
    link: "https://sumityadavproject.netlify.app/",
    tech: ["JavaScript", "API Integration", "CSS"],
    icon: <FaCloudSun />,
    color: "cyan",
    github: "",
  },
  {
    id: 6,
    number: "06",
    title: "Tic-Tac-Toe Game",
    category: "BROWSER GAME",
    desc: "An interactive two-player Tic-Tac-Toe browser game built with vanilla JavaScript and clean state handling.",
    link: "https://tictacsy.netlify.app/",
    tech: ["HTML", "CSS", "JavaScript"],
    icon: <FaCheckCircle />,
    color: "pink",
    github: "",
  },
  {
    id: 7,
    number: "07",
    title: "Todo List App",
    category: "PRODUCTIVITY APP",
    desc: "A lightweight task manager in React for organizing daily tasks with persistent local storage.",
    link: "https://todospark-sy.vercel.app/",
    tech: ["React.js", "CSS", "Local Storage"],
    icon: <FaLaptopCode />,
    color: "purple",
    github: "",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="projects-section">
      <div className="projects-bg-glow projects-bg-glow-one" />
      <div className="projects-bg-glow projects-bg-glow-two" />

      <div className="projects-container">
        <motion.div
          className="projects-heading"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
        >
          <span className="projects-eyebrow">
            <FaFolderOpen />
            WORK
          </span>

          <h2>Selected Projects.</h2>

          <p>
            Web applications, utilities, and frontend projects built and deployed.
          </p>
        </motion.div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              className={`project-card project-${project.color}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.4,
                delay: (index % 3) * 0.08,
              }}
            >
              <div className="project-card-top">
                <span className="project-number">
                  {project.number}
                </span>
                <span className="project-category">
                  {project.category}
                </span>
              </div>

              <div className="project-visual">
                <div className="project-icon">
                  {project.icon}
                </div>
              </div>

              <div className="project-card-content">
                <h3>{project.title}</h3>
                <p>{project.desc}</p>

                <div className="project-tech-list">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="project-tech-tag"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="project-card-actions">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-live-button"
                  aria-label={`Open live demo of ${project.title}`}
                >
                  Live Demo
                  <FaExternalLinkAlt />
                </a>

                {project.github ? (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-github-button"
                    aria-label={`GitHub repository for ${project.title}`}
                  >
                    <FaGithub />
                  </a>
                ) : null}
              </div>
            </motion.article>
          ))}
        </div>

        <div className="projects-bottom-note">
          <FaReact />
          <span>Built with React, JavaScript, and modern web standards.</span>
        </div>
      </div>
    </section>
  );
};

export default Projects;