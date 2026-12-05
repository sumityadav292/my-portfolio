import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaWhatsapp,
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaPaperPlane,
  FaCheckCircle,
  FaCode,
  FaPhoneAlt,
} from "react-icons/fa";
import emailjs from "emailjs-com";

const socials = [
  {
    name: "GitHub",
    href: "https://github.com/sumityadav292",
    icon: <FaGithub />,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/sumit8887y/",
    icon: <FaLinkedin />,
  },
  {
    name: "Email",
    href: "mailto:yadavsumit0199@gmail.com",
    icon: <FaEnvelope />,
  },
  {
    name: "LeetCode",
    href: "https://leetcode.com/u/Sumit63yadav/",
    icon: <FaCode />,
  },
  {
    name: "WhatsApp",
    href: "https://wa.me/918887905495",
    icon: <FaWhatsapp />,
  },
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setStatus("");
    setSuccess(false);
  };

  const sendEmail = async (event) => {
    event.preventDefault();

    if (sending) return;

    setSending(true);
    setStatus("Sending your message...");
    setSuccess(false);

    try {
      await emailjs.send(
        "service_0c1tues",
        "template_y0qwar8",
        {
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim(),
        },
        "ebKDF7AWzup_etuSD"
      );

      setStatus("Message sent. I will get back to you shortly.");
      setSuccess(true);

      setFormData({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      console.error("EmailJS error:", error);
      setStatus(
        "Could not send the message right now. Please email me directly."
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-bg-glow contact-bg-glow-one" />
      <div className="contact-bg-glow contact-bg-glow-two" />

      <div className="contact-container">
        <motion.div
          className="contact-heading"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
        >
          <span className="contact-eyebrow">
            <FaEnvelope />
            CONTACT
          </span>

          <h2>Get in Touch.</h2>

          <p>
            Have a website project, freelance inquiry, or developer role? Send a message below.
          </p>
        </motion.div>

        <div className="contact-layout">
          <motion.div
            className="contact-info-panel"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
          >
            <div className="contact-info-top">
              <div className="contact-info-icon">
                <FaPaperPlane />
              </div>

              <span className="contact-info-label">DIRECT CONTACT</span>
            </div>

            <h3>Start a conversation.</h3>

            <p className="contact-info-description">
              Available for React.js development, business websites,
              full-stack web applications, and site redesigns.
            </p>

            <a
              href="mailto:yadavvishal0199@gmail.com"
              className="contact-email-card"
            >
              <span className="contact-email-icon">
                <FaEnvelope />
              </span>

              <span className="contact-email-content">
                <span>Email</span>
                <strong>yadavvishal0199@gmail.com</strong>
              </span>
            </a>

            <div className="contact-social-heading">
              <span>PROFILES</span>
              <span className="contact-social-line" />
            </div>

            <div className="contact-social-list">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target={social.name === "Email" ? undefined : "_blank"}
                  rel={
                    social.name === "Email"
                      ? undefined
                      : "noopener noreferrer"
                  }
                  aria-label={social.name}
                  title={social.name}
                  className="contact-social-link"
                >
                  {social.icon}
                  <span>{social.name}</span>
                </a>
              ))}
            </div>

            <div className="contact-note">
              <FaCheckCircle />
              <span>Typically replies within 24 hours.</span>
            </div>
          </motion.div>

          <motion.div
            className="contact-form-panel"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
          >
            <div className="contact-form-heading">
              <span className="contact-form-label">MESSAGE FORM</span>
              <h3>Send project details.</h3>
              <p>Share what you are looking to build and I will follow up.</p>
            </div>

            <form className="contact-form" onSubmit={sendEmail}>
              <div className="contact-field">
                <label htmlFor="contact-name">Your Name</label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  autoComplete="name"
                  maxLength={100}
                  required
                  disabled={sending}
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-email">Email Address</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  autoComplete="email"
                  maxLength={254}
                  required
                  disabled={sending}
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Briefly describe your project or inquiry..."
                  rows={5}
                  maxLength={3000}
                  required
                  disabled={sending}
                />
                <span className="contact-character-count">
                  {formData.message.length}/3000
                </span>
              </div>

              <button
                type="submit"
                className="contact-submit-button"
                disabled={sending}
              >
                {sending ? (
                  <>
                    Sending...
                    <span className="contact-spinner" />
                  </>
                ) : (
                  <>
                    Send Message
                    <FaPaperPlane />
                  </>
                )}
              </button>

              {status && (
                <p
                  className={`contact-form-status ${
                    success ? "contact-status-success" : ""
                  }`}
                  role="status"
                  aria-live="polite"
                >
                  {success && <FaCheckCircle />}
                  {status}
                </p>
              )}
            </form>
          </motion.div>
        </div>

        <footer className="contact-footer">
          <div className="contact-footer-top">
            <a href="#home" className="contact-footer-brand">
              SUMIT YADAV
            </a>

            <div className="footer-action-buttons">
              <a
                href="tel:+918887905495"
                className="footer-action-btn footer-call-btn"
                aria-label="Call Sumit Yadav"
              >
                <span className="footer-btn-icon">
                  <FaPhoneAlt />
                </span>
                <span className="footer-btn-label">Call Now</span>
              </a>

              <a
                href="https://wa.me/918887905495"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-action-btn footer-whatsapp-btn"
                aria-label="Chat on WhatsApp with Sumit Yadav"
              >
                <span className="footer-btn-icon">
                  <FaWhatsapp />
                </span>
                <span className="footer-btn-label">WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="contact-footer-bottom">
            <p>Web Developer — Mumbai, India</p>

            <span className="contact-footer-copy">
              © {new Date().getFullYear()} Sumit Yadav
            </span>
          </div>
        </footer>
      </div>
    </section>
  );
};

export default Contact;