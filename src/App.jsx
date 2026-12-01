import { motion } from 'framer-motion'
import {
  ArrowDown,
  ArrowRight,
  GitBranch,
  Mail,
  // Linkedin,
  Menu,
  Download,
  Code2,
  Sparkles,
  X,
  MessageCircle,
} from 'lucide-react'

import { useState } from 'react'
import './App.css'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <main>
      {/* NAVBAR */}
      <header className="navbar">
        <a href="#home" className="logo">
          Rahul<span>.</span>
        </a>

        <nav className={menuOpen ? 'nav-links active' : 'nav-links'}>
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
        </nav>

        <a href="#contact" className="nav-button">
          Let's Talk <ArrowRight size={16} />
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      {/* HERO SECTION */}
      <section className="hero-section" id="home">
        <div className="hero-content">
          <motion.div
            className="availability"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="status-dot"></span>
            Available for opportunities
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            Hi, I'm <span>Rahul Yadav.</span>
            <br />
            I build digital
            <br />
            <span className="gradient-text">experiences.</span>
          </motion.h1>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            I'm a Web Developer passionate about creating modern,
            responsive and user-friendly web applications.
            I love turning ideas into meaningful digital experiences.
          </motion.p>

          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <a href="#projects" className="primary-button">
              Explore My Work <ArrowRight size={18} />
            </a>

            <a href="#contact" className="secondary-button">
              Contact Me <Mail size={18} />
            </a>

            <a
  href="/Rahul-Yadav-Resume.pdf"
  download="Rahul-Yadav-Resume.pdf"
  className="secondary-button"
>
  <Download size={18} />
  Download Resume
</a>
          </motion.div>

          <motion.div
            className="social-links"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <span>FIND ME ON</span>
            <a
              href="https://github.com/Yadavji04"
              target="_blank"
              rel="noreferrer"
              aria-label="GitBranch"
            >
              <svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="currentColor"
  aria-hidden="true"
>
  <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.62 1.21 3.26.93.1-.72.39-1.21.71-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.61 5.23-5.1 5.51.4.35.76 1.03.76 2.08V22c0 .29.2.63.77.52A11.1 11.1 0 0 0 12 .9z" />
</svg>
            </a>
            <a
  href="https://www.linkedin.com/in/rahul-yadav-1b5095202/"
  target="_blank"
  rel="noreferrer"
  aria-label="LinkedIn"
>
  <svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  aria-hidden="true"
>
  <rect width="24" height="24" rx="4" fill="#0A66C2" />
  <path
    fill="#FFFFFF"
    d="M7 9h3v10H7V9zm1.5-4a1.75 1.75 0 1 0 0 3.5 1.75 1.75 0 0 0 0-3.5zM12 9h2.9v1.4h.04c.4-.76 1.38-1.55 2.84-1.55 3.04 0 3.6 2 3.6 4.6V19h-3v-4.9c0-1.17-.02-2.68-1.64-2.68-1.64 0-1.89 1.28-1.89 2.59V19H12V9z"
  />
</svg>
</a>
          </motion.div>
        </div>

        {/* PROFILE VISUAL */}
        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9 }}
        >
          <div className="glow-circle"></div>

          <div className="profile-card">
            <div className="profile-top">
              <span className="window-dot red"></span>
              <span className="window-dot yellow"></span>
              <span className="window-dot green"></span>
              <span className="profile-label">developer.js</span>
            </div>

            <div className="profile-avatar">
              RY
            </div>

            <h2>Rahul Yadav</h2>
            <p className="profile-role">Web Developer</p>

            <div className="profile-divider"></div>

            <div className="profile-info">
              <div>
                <Code2 size={17} />
                <span>React & JavaScript</span>
              </div>
              <div>
                <Sparkles size={17} />
                <span>Creative Development</span>
              </div>
              <div>
                <Mail size={17} />
                <span>Bhopal, India</span>
              </div>
            </div>
          </div>

          <div className="floating-tag tag-one">
            <span>⚛️</span> React.js
          </div>

          <div className="floating-tag tag-two">
            <span>💻</span> Web Developer
          </div>
        </motion.div>

        <a href="#about" className="scroll-indicator">
          <ArrowDown size={17} />
          Scroll to explore
        </a>
      </section>

      {/* ABOUT SECTION - NEXT MILESTONE */}
      <section id="about" className="placeholder-section">
  <span className="section-label">01 / ABOUT ME</span>
  <h2>Turning ideas into digital experiences.</h2>
  <p>
    I'm Rahul Yadav, a Web Developer from Bhopal, India.
    I have a Computer Science engineering background and
    experience working on web development projects.
    I enjoy building responsive websites, working with APIs,
    and solving real-world problems through code.
  </p>

  <div className="about-details">
    <div>
      <strong>B.Tech CSE</strong>
      <span>LNCT, Bhopal</span>
    </div>
    <div>
      <strong>8.48 CGPA</strong>
      <span>Graduation Score</span>
    </div>
    <div>
      <strong>Bhopal, India</strong>
      <span>Based in</span>
    </div>
  </div>
</section>

      <section id="skills" className="placeholder-section">
  <span className="section-label">02 / MY SKILLS</span>
  <h2>Technologies I work with.</h2>
  <p>Tools and technologies I use to build web experiences.</p>

  <div className="skills-grid">
    {[
      'HTML5',
      'CSS3',
      'JavaScript',
      'React.js',
      'Tailwind CSS',
      'Vite',
      'PHP',
      'SQL',
      'Git & GitHub',
      'REST APIs',
    ].map((skill) => (
      <div className="skill-card" key={skill}>
        <span>{skill}</span>
      </div>
    ))}
  </div>
</section>


<section id="experience" className="placeholder-section">
  <span className="section-label">03 / EXPERIENCE</span>
  <h2>My professional journey.</h2>
  <p>My work experience and professional background.</p>

  <div className="experience-list">
    <div className="experience-card">
      <div className="experience-top">
        <div>
          <h3>Web Developer</h3>
          <h4>SynQues Consultancy Pvt. Ltd.</h4>
        </div>
        <span className="experience-date">2024 – 2025</span>
      </div>
      <ul>
        <li>Worked on CRUD-based modules and hierarchical data structures.</li>
        <li>Integrated BNS-POS aggregator APIs using JSON and webhooks.</li>
        <li>Contributed to website migrations and AWS integration.</li>
        <li>Resolved JavaScript errors and application issues.</li>
      </ul>
    </div>

<div className="experience-card">
  <div className="experience-top">
    <div>
      <h3>Freelance Web Developer</h3>
      <h4>Self-Employed</h4>
    </div>
    <span className="experience-date">2025 – Present</span>
  </div>
  <ul>
    <li>Worked on website development and customization tasks.</li>
    <li>Built and updated responsive web pages.</li>
    <li>Worked with HTML, CSS, JavaScript and web technologies.</li>
  </ul>
</div>
  
  </div>
</section>


      <section id="projects" className="placeholder-section">
  <span className="section-label">04 / MY WORK</span>
  <h2>Projects I've worked on.</h2>
  <p>A selection of my frontend development projects.</p>

  <div className="projects-grid">
    <div className="project-card">
      <div className="project-number">01</div>
      <h3>DisneyPlus Clone</h3>
      <p>A Disney+ inspired streaming platform interface built using React and JavaScript.</p>
      <div className="project-tech"><span>React.js</span><span>JavaScript</span><span>Tailwind CSS</span></div>
      <div className="project-links">
        <a className="live-demo-link" href="https://disney-plus-clone-plum-gamma.vercel.app/" target="_blank" rel="noreferrer">
          Live Demo ↗
        </a>
        <a href="https://github.com/Yadavji04/DisneyPlus-Clone" target="_blank" rel="noreferrer">View on GitHub ↗</a>
      </div>
    </div>

    <div className="project-card">
      <div className="project-number">02</div>
      <h3>Travel Agency Website</h3>
      <p>A user-friendly travel agency website with responsive layouts and interactive elements.</p>
      <div className="project-tech"><span>HTML</span><span>CSS</span><span>JavaScript</span></div>
      <div className="project-links">
        <a className="live-demo-link" href="https://yadavji04.github.io/TravelAgency/" target="_blank" rel="noreferrer">
          Live Demo ↗
        </a>
        <a href="https://github.com/Yadavji04/TravelAgency" target="_blank" rel="noreferrer">View on GitHub ↗</a>
      </div>
    </div>

    <div className="project-card">
      <div className="project-number">03</div>
      <h3>Dribbble Website Clone</h3>
      <p>A responsive Dribbble-inspired website showcasing modern frontend design and interactive features.</p>
      <div className="project-tech"><span>HTML</span><span>CSS</span><span>JavaScript</span></div>
      <div className="project-links">
        <a className="live-demo-link" href="https://yadavji04.github.io/Dribble/" target="_blank" rel="noreferrer">
          Live Demo ↗
        </a>
        <a href="https://github.com/Yadavji04/Dribble" target="_blank" rel="noreferrer">View on GitHub ↗</a>
      </div>
    </div>

    <div className="project-card">
      <div className="project-number">04</div>
      <h3>Tesla Clone</h3>
      <p>A Tesla-inspired website featuring modern UI and interactive components.</p>
      <div className="project-tech"><span>React.js</span><span>JavaScript</span></div>
      <div className="project-links">
        <a className="live-demo-link" href="https://tesla-clone-wine-two.vercel.app/" target="_blank" rel="noreferrer">
          Live Demo ↗
        </a>
        <a href="https://github.com/Yadavji04/Tesla-Clone" target="_blank" rel="noreferrer">View on GitHub ↗</a>
      </div>
    </div>
  </div>
</section>

      <section id="contact" className="placeholder-section contact-section">
  <span className="section-label">05 / CONTACT</span>
  <h2>Let's build something together.</h2>
  <p>
    I'm open to web development opportunities, freelance projects
    and collaborations. Feel free to get in touch.
  </p>

  <div className="contact-cards">
    <a href="mailto:yrahul0418@gmail.com" className="contact-card">
      <Mail size={24} />
      <div>
        <h3>Email Me</h3>
        <span>yrahul0418@gmail.com</span>
      </div>
      <ArrowRight size={18} />
    </a>

    <a
      href="https://wa.me/918962159691"
      target="_blank"
      rel="noreferrer"
      className="contact-card"
    >
      <MessageCircle size={24} />
      <div>
        <h3>WhatsApp</h3>
        <span>Let's have a conversation</span>
      </div>
      <ArrowRight size={18} />
    </a>

    <a
      href="https://github.com/Yadavji04"
      target="_blank"
      rel="noreferrer"
      className="contact-card"
    >
      <GitBranch size={24} />
      <div>
        <h3>GitHub</h3>
        <span>Check out my work</span>
      </div>
      <ArrowRight size={18} />
    </a>
  </div>
</section>


      <footer className="footer">
        <p>© 2026 Rahul Yadav. Built with React.</p>
      </footer>
    </main>
  )
}

export default App