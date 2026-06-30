// App.jsx
import React, { useEffect, useRef, useState } from 'react';
import './App.css';
import {
  GENERAL_INFO,
  SOCIAL_LINKS,
  MY_STACK,
  PROJECTS,
  MY_EXPERIENCE,
} from './data';

// ---------- Navbar Component ----------
const Navbar = ({ activeSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : 'unset';
  }, [isMobileMenuOpen]);

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-container">
        <a href="#home" className="navbar-logo">
          <span className="logo-text">RK</span>
          <span className="logo-dot">.</span>
        </a>
        <ul className={`navbar-links ${isMobileMenuOpen ? 'active' : ''}`}>
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className={activeSection === link.href.slice(1) ? 'active' : ''}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>
        <button
          className={`hamburger ${isMobileMenuOpen ? 'active' : ''}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <span></span><span></span><span></span>
        </button>
      </div>
    </nav>
  );
};

// ---------- Hero Component ----------
const Hero = () => {
  const heroRef = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => e.target.classList.add('visible')),
      { threshold: 0.2 }
    );
    heroRef.current?.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="home" className="hero" ref={heroRef}>
      <div className="container hero-container">
        <div className="hero-content">
          <div className="hero-badge animate-on-scroll">
            <span className="badge-dot"></span> Available for collaboration
          </div>
          <h1 className="hero-title animate-on-scroll">
            Hi, I'm <span className="highlight">Rachit Kumar</span><br />
            <span className="typing-text">Full Stack Developer</span>
          </h1>
          <p className="hero-subtitle animate-on-scroll">
            I build modern, responsive, and high-performance web applications
            with a focus on clean code and great user experiences.
          </p>
          <div className="hero-actions animate-on-scroll">
            <a href="#contact" className="btn">
              Let's Talk
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14" /><path d="M12 5l7 7-7 7" />
              </svg>
            </a>
            <a href="#projects" className="btn btn-outline">View Projects</a>
          </div>
          <div className="hero-social animate-on-scroll">
            {SOCIAL_LINKS.map((link) => (
              <a key={link.name} href={link.url} target="_blank" rel="noopener noreferrer" className="social-link">
                <i className={`fab fa-${link.name}`}></i>
                <span>{link.name}</span>
              </a>
            ))}
          </div>
        </div>
        <div className="hero-visual animate-on-scroll">
          <div className="hero-orb">
            <div className="orb-inner"></div>
            <div className="orb-ring"></div>
            <div className="orb-ring ring-2"></div>
            <div className="orb-ring ring-3"></div>
          </div>
          <div className="hero-code-block">
            <div className="code-line"><span className="code-keyword">const</span> <span className="code-var">developer</span> <span className="code-operator">=</span> <span className="code-brace">{'{'}</span></div>
            <div className="code-line indent"><span className="code-key">name</span>: <span className="code-string">"Rachit Kumar"</span>,</div>
            <div className="code-line indent"><span className="code-key">role</span>: <span className="code-string">"Full Stack Developer"</span>,</div>
            <div className="code-line indent"><span className="code-key">stack</span>: <span className="code-bracket">[</span><span className="code-string">"React"</span>, <span className="code-string">"Node"</span>, <span className="code-string">"MongoDB"</span><span className="code-bracket">]</span>,</div>
            <div className="code-line indent"><span className="code-key">passion</span>: <span className="code-string">"Building amazing things"</span></div>
            <div className="code-line"><span className="code-brace">{'}'}</span><span className="code-semicolon">;</span></div>
          </div>
        </div>
      </div>
      <div className="hero-scroll-indicator">
        <span>Scroll</span>
        <div className="scroll-line"><div className="scroll-dot"></div></div>
      </div>
    </section>
  );
};

// ---------- About Component ----------
const About = () => {
  const sectionRef = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => e.target.classList.add('visible')),
      { threshold: 0.1 }
    );
    sectionRef.current?.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="section about" ref={sectionRef}>
      <div className="container">
        <div className="section-header animate-on-scroll">
          <h2>About Me</h2>
          <p>Passionate developer crafting digital experiences</p>
        </div>
        <div className="about-grid">
          <div className="about-content animate-on-scroll">
            <h3>Building the future, one line of code at a time</h3>
            <p>
              I'm a Full Stack Developer with a passion for creating beautiful,
              functional, and user-centric web applications. With expertise in
              both frontend and backend technologies, I bring ideas to life
              through clean code and thoughtful design.
            </p>
            <p>
              My journey in web development started with a curiosity for how
              things work on the internet, and it has evolved into a career
              where I get to solve complex problems and build solutions that
              make a difference.
            </p>
            <div className="about-stats">
              <div className="stat-item"><span className="stat-number">1+</span><span className="stat-label">Years Experience</span></div>
              <div className="stat-item"><span className="stat-number">10+</span><span className="stat-label">Projects Completed</span></div>
              <div className="stat-item"><span className="stat-number">5+</span><span className="stat-label">Technologies</span></div>
            </div>
          </div>
          <div className="about-image animate-on-scroll">
            <div className="about-image-wrapper">
              <div className="image-placeholder"><span className="placeholder-icon">👨‍💻</span></div>
              <div className="floating-card card-1"><span>⚛️</span> React</div>
              <div className="floating-card card-2"><span>🟢</span> Node.js</div>
              <div className="floating-card card-3"><span>🗄️</span> MongoDB</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ---------- Skills Component ----------
const Skills = ({ stack }) => {
  const sectionRef = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => e.target.classList.add('visible')),
      { threshold: 0.05 }
    );
    sectionRef.current?.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const categories = [
    { key: 'frontend', label: 'Frontend', icon: '🎨', items: stack.frontend },
    { key: 'backend', label: 'Backend', icon: '⚙️', items: stack.backend },
    { key: 'database', label: 'Database', icon: '🗄️', items: stack.database },
    { key: 'tools', label: 'Tools & DevOps', icon: '🛠️', items: stack.tools },
  ];

  return (
    <section id="skills" className="section skills" ref={sectionRef}>
      <div className="container">
        <div className="section-header animate-on-scroll">
          <h2>My Stack</h2>
          <p>Technologies I work with to build amazing products</p>
        </div>
        <div className="skills-grid">
          {categories.map((cat, idx) => (
            <div key={cat.key} className="skill-category animate-on-scroll" style={{ transitionDelay: `${idx * 100}ms` }}>
              <div className="category-header">
                <span className="category-icon">{cat.icon}</span>
                <h3>{cat.label}</h3>
                <span className="category-count">{cat.items.length}</span>
              </div>
              <div className="skill-items">
                {cat.items.map((skill) => (
                  <div key={skill.name} className="skill-item">
                    <div className="skill-icon-wrapper">
                      <img src={skill.icon} alt={skill.name} className="skill-icon" onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }} />
                      <span className="skill-icon-fallback">{skill.name[0]}</span>
                    </div>
                    <span className="skill-name">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ---------- Projects Component ----------
const Projects = ({ projects }) => {
  const sectionRef = useRef(null);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => e.target.classList.add('visible')),
      { threshold: 0.05 }
    );
    sectionRef.current?.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const openModal = (project) => {
    setSelectedProject(project);
    document.body.style.overflow = 'hidden';
  };
  const closeModal = () => {
    setSelectedProject(null);
    document.body.style.overflow = 'unset';
  };

  useEffect(() => {
    const handleEsc = (e) => { if (e.key === 'Escape') closeModal(); };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, []);

  return (
    <section id="projects" className="section projects" ref={sectionRef}>
      <div className="container">
        <div className="section-header animate-on-scroll">
          <h2>Projects</h2>
          <p>Some of the things I've built</p>
        </div>
        <div className="projects-grid">
          {projects.map((project, idx) => (
            <div key={project.slug} className="project-card animate-on-scroll" style={{ transitionDelay: `${idx * 150}ms` }} onClick={() => openModal(project)}>
              <div className="project-thumbnail">
                <div className="thumbnail-placeholder"><span className="project-emoji">🚀</span></div>
                <div className="project-overlay"><span className="view-project">View Project</span></div>
              </div>
              <div className="project-info">
                <div className="project-meta">
                  <span className="project-year">{project.year}</span>
                  <span className="project-badge">Featured</span>
                </div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description.split('\n')[0].slice(0, 100)}...</p>
                <div className="project-tech">
                  {project.techStack.slice(0, 4).map((tech) => <span key={tech} className="tech-tag">{tech}</span>)}
                  {project.techStack.length > 4 && <span className="tech-tag more">+{project.techStack.length - 4}</span>}
                </div>
              </div>
            </div>
          ))}
        </div>

        {selectedProject && (
          <div className="project-modal" onClick={closeModal}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <button className="modal-close" onClick={closeModal}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M18 6L6 18" /><path d="M6 6l12 12" /></svg>
              </button>
              <div className="modal-body">
                <div className="modal-header">
                  <h2>{selectedProject.title}</h2>
                  <div className="modal-meta">
                    <span className="modal-year">{selectedProject.year}</span>
                    <a href={selectedProject.liveUrl} target="_blank" rel="noopener noreferrer" className="modal-live-link" onClick={(e) => e.stopPropagation()}>Live Demo →</a>
                  </div>
                </div>
                <div className="modal-thumbnail"><div className="modal-thumb-placeholder"><span>📸</span></div></div>
                <div className="modal-details">
                  <div className="modal-section">
                    <h4>Description</h4>
                    <div className="modal-description">{selectedProject.description.split('\n').map((line, i) => <p key={i}>{line}</p>)}</div>
                  </div>
                  <div className="modal-section">
                    <h4>My Role</h4>
                    <div className="modal-role">{selectedProject.role.split('\n').map((line, i) => <p key={i}>{line}</p>)}</div>
                  </div>
                  <div className="modal-section">
                    <h4>Tech Stack</h4>
                    <div className="modal-tech-stack">{selectedProject.techStack.map((tech) => <span key={tech} className="tech-tag">{tech}</span>)}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

// ---------- Experience Component ----------
const Experience = ({ experiences }) => {
  const sectionRef = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => e.target.classList.add('visible')),
      { threshold: 0.1 }
    );
    sectionRef.current?.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="experience" className="section experience" ref={sectionRef}>
      <div className="container">
        <div className="section-header animate-on-scroll">
          <h2>Experience</h2>
          <p>Where I've worked and what I've done</p>
        </div>
        <div className="experience-timeline">
          {experiences.length === 0 ? (
            <div className="no-experience animate-on-scroll"><p>No experience entries yet.</p></div>
          ) : (
            experiences.map((exp, idx) => (
              <div key={idx} className="experience-item animate-on-scroll" style={{ transitionDelay: `${idx * 150}ms` }}>
                <div className="experience-dot"></div>
                <div className="experience-line"></div>
                <div className="experience-card">
                  <div className="experience-header">
                    <div>
                      <h3>{exp.title}</h3>
                      <span className="experience-company">{exp.company}</span>
                    </div>
                    <span className="experience-duration">{exp.duration}</span>
                  </div>
                  <div className="experience-body">
                    <p>Working as a {exp.title} at {exp.company}, building scalable web applications and collaborating with cross-functional teams to deliver high-quality software solutions.</p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
};

// ---------- Contact Component ----------
const Contact = ({ info, socialLinks }) => {
  const sectionRef = useRef(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => e.target.classList.add('visible')),
      { threshold: 0.05 }
    );
    sectionRef.current?.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(info.emailSubject);
    const body = encodeURIComponent(`${formData.message}\n\n— ${formData.name} (${formData.email})`);
    window.location.href = `mailto:${info.email}?subject=${subject}&body=${body}`;
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="section contact" ref={sectionRef}>
      <div className="container">
        <div className="section-header animate-on-scroll">
          <h2>Get In Touch</h2>
          <p>Have a project in mind? Let's work together</p>
        </div>
        <div className="contact-grid">
          <div className="contact-info animate-on-scroll">
            <h3>Let's build something amazing</h3>
            <p>I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.</p>
            <div className="contact-details">
              <div className="contact-detail">
                <span className="detail-icon">📧</span>
                <div>
                  <span className="detail-label">Email</span>
                  <a href={`mailto:${info.email}`} className="detail-value">{info.email}</a>
                </div>
              </div>
              <div className="contact-detail">
                <span className="detail-icon">🌐</span>
                <div>
                  <span className="detail-label">Social</span>
                  <div className="detail-socials">
                    {socialLinks.map((link) => (
                      <a key={link.name} href={link.url} target="_blank" rel="noopener noreferrer" className="detail-social-link">{link.name}</a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="contact-availability">
              <span className="availability-dot"></span>
              <span>Available for freelance work</span>
            </div>
          </div>
          <form className="contact-form animate-on-scroll" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Your Name</label>
              <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} placeholder="John Doe" required />
            </div>
            <div className="form-group">
              <label htmlFor="email">Your Email</label>
              <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} placeholder="john@example.com" required />
            </div>
            <div className="form-group">
              <label htmlFor="message">Your Message</label>
              <textarea id="message" name="message" value={formData.message} onChange={handleChange} placeholder="Tell me about your project..." rows="5" required />
            </div>
            <button type="submit" className="btn">
              {isSubmitted ? '✓ Message Sent!' : 'Send Message'}
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 2L11 13" /><path d="M22 2L15 22l-4-9-9-4 20-7z" />
              </svg>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

// ---------- Footer Component ----------
const Footer = ({ socialLinks }) => {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <span className="footer-logo">RK</span>
            <p className="footer-tagline">Building digital experiences with passion and precision.</p>
          </div>
          <div className="footer-social">
            {socialLinks.map((link) => (
              <a key={link.name} href={link.url} target="_blank" rel="noopener noreferrer" className="footer-social-link">
                <i className={`fab fa-${link.name}`}></i>
              </a>
            ))}
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {year} Rachit Kumar. All rights reserved.</p>
          <p className="footer-built">Built with <span className="heart">❤️</span> using React</p>
        </div>
      </div>
    </footer>
  );
};

// ---------- Main App ----------
function App() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'experience', 'contact'];
      const scrollPos = window.scrollY + 100;
      for (const sec of sections) {
        const el = document.getElementById(sec);
        if (el) {
          const { offsetTop, offsetHeight } = el;
          if (scrollPos >= offsetTop && scrollPos < offsetTop + offsetHeight) {
            setActiveSection(sec);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="app">
      <Navbar activeSection={activeSection} />
      <main>
        <Hero />
        <About />
        <Skills stack={MY_STACK} />
        <Projects projects={PROJECTS} />
        <Experience experiences={MY_EXPERIENCE} />
        <Contact info={GENERAL_INFO} socialLinks={SOCIAL_LINKS} />
      </main>
      <Footer socialLinks={SOCIAL_LINKS} />
    </div>
  );
}

export default App;