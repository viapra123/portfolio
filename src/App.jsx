import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import './App.css'

// Data
const personalInfo = {
  name: "Vanshika Sapariya",
  location: "Amravati, Maharashtra",
  bio: "Mastering the Art of Software Excellence through Development & Quality Assurance.",
  about: [
    "I am a results-driven MCA student with a deep passion for building robust digital ecosystems. My approach merges technical precision with creative problem-solving to deliver software that isn't just functional—it's exceptional.",
    "Specializing in both development and systematic testing, I ensure every project is engineered for performance and polished for the best possible user experience."
  ]
}

const stats = [
  { val: "3+", label: "Projects Built", icon: "fas fa-rocket" },
  { val: "10+", label: "Technologies", icon: "fas fa-code" },
  { val: "MCA", label: "Pursuing", icon: "fas fa-user-graduate" }
]

const services = [
  { emoji: "👩‍💻", title: "Developer", desc: "Building full-stack web applications with modern frameworks" },
  { emoji: "🔍", title: "Tester", desc: "Ensuring software quality through systematic testing" },
  { emoji: "🎨", title: "Creator", desc: "Designing intuitive user experiences that delight" }
]

const skillCategories = [
  {
    title: "Frontend",
    emoji: "🎨",
    items: ["HTML5", "CSS3", "JavaScript", "React.js", "Next.js", "Tailwind"]
  },
  {
    title: "Backend",
    emoji: "⚙️",
    items: ["Node.js", "Express.js", "MongoDB", "MySQL", "Java"]
  },
  {
    title: "Testing & QA",
    emoji: "🧪",
    items: ["Manual", "Test Cases", "SDLC/STLC", "SoapUI", "Jira"]
  },
  {
    title: "Tools",
    emoji: "🛠️",
    items: ["Git", "GitHub", "VS Code", "Vercel", "Netlify"]
  }
]

const projects = [
  {
    id: "01",
    title: "Smart Hire Hub",
    year: "2025",
    desc: "AI-powered career platform with smart resume analysis and career guidance.",
    tags: ["Next.js", "GPT-4", "Gemini AI"],
    icon: "🤖"
  },
  {
    id: "02",
    title: "Attendance System",
    year: "2024",
    desc: "Web-based college attendance management with automated reports and MySQL integration.",
    tags: ["Java", "MySQL", "HTML/CSS", "NetBeans"],
    icon: "🎓"
  },
  {
    id: "03",
    title: "Amazon QA Testing",
    year: "2025",
    desc: "Comprehensive test case documentation for e-commerce authentication flows.",
    tags: ["Manual Testing", "QA", "Documentation"],
    icon: "🛒"
  }
]

const education = [
  {
    status: "CURRENT",
    degree: "Master of Computer Application",
    institution: "Sant Gadge Baba Amravati University"
  },
  {
    status: "COMPLETED",
    degree: "Bachelor of Computer Application",
    institution: "Brijlal Biyani Science College"
  }
]

// Components
function ThemePicker({ currentColor, setCurrentColor }) {
  const themes = [
    { id: 'sunset', class: 'theme-sunset', label: 'Sunset' },
    { id: 'classic', class: 'theme-classic', label: 'Classic' },
    { id: 'fresh', class: 'theme-fresh', label: 'Fresh' },
    { id: 'cyber', class: 'theme-cyber', label: 'Cyber' }
  ]
  return (
    <div className="theme-picker-container">
      <div className="theme-picker">
        {themes.map(t => (
          <button
            key={t.id}
            className={`theme-btn ${t.class} ${currentColor === t.id ? 'active' : ''}`}
            onClick={() => setCurrentColor(t.id)}
            title={t.label}
          />
        ))}
      </div>
    </div>
  )
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        <a href="#home" className="logo">
          <span>Vanshika</span>
        </a>
        <div className="nav-menu">
          <a href="#home">Home</a>
          <a href="#projects">Work</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </nav>
  )
}

function App() {
  const [theme, setTheme] = useState('dark')
  const [colorTheme, setColorTheme] = useState('sunset')
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    document.documentElement.setAttribute('data-color-theme', colorTheme)

    const handleMouseMove = (e) => setMousePos({ x: e.clientX, y: e.clientY })
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [theme, colorTheme])

  const magneticVariants = {
    initial: { x: 0, y: 0 },
    hover: (pos) => ({
      x: pos.x * 0.4,
      y: pos.y * 0.4,
      transition: { type: "spring", stiffness: 150, damping: 15, mass: 0.1 }
    })
  };

  return (
    <div className="app">
      <motion.div
        className="custom-cursor"
        animate={{ x: mousePos.x - 10, y: mousePos.y - 10 }}
        transition={{ type: "spring", damping: 30, stiffness: 200, mass: 0.5 }}
      />
      <Navbar />
      <ThemePicker currentColor={colorTheme} setCurrentColor={setColorTheme} />


      {/* Hero */}
      <section id="home" className="hero">
        <div className="container">
          <div className="hero-content">
            <motion.div
              className="hero-badge"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              READY TO ENGINEER THE FUTURE
            </motion.div>
            <motion.h1
              className="hero-title"
              initial={{ opacity: 0, y: 80 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              VANSHIKA<br />
              <motion.span
                className="outline-text"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 1 }}
              >
                SAPARIYA
              </motion.span>
            </motion.h1>
            <motion.div
              className="hero-buttons"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              <motion.a
                href="#projects"
                className="btn btn-primary"
                whileHover={{ scale: 1.05 }}
              >
                EXPLORE WORK <i className="fas fa-arrow-right"></i>
              </motion.a>
              <motion.button
                className="btn btn-secondary"
                onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')}
                whileHover={{ backgroundColor: "rgba(255,255,255,0.1)" }}
              >
                {theme === 'light' ? '🌙' : '☀️'}
              </motion.button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Bento Showcase (About + Services) */}
      <section id="about" className="section">
        <div className="container">
          <motion.div
            className="bento-grid"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            {/* Main Bio - Large Block */}
            <div className="bento-item col-span-2 row-span-2">
              <span className="hero-number">02</span>
              <h2 className="about-title">MISSION</h2>
              <p className="bio-lead">{personalInfo.bio}</p>
              <div className="about-paras">
                <p>{personalInfo.about[0]}</p>
              </div>
            </div>

            {/* Stats Block */}
            <div className="bento-item">
              <div className="stats-mini">
                {stats.map((s, i) => (
                  <div key={i} className="stat-mini-box">
                    <span className="stat-val">{s.val}</span>
                    <span className="stat-label">{s.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Service 1 */}
            <div className="bento-item">
              <span className="service-emoji">{services[0].emoji}</span>
              <h3>{services[0].title}</h3>
              <p className="small-text">{services[0].desc}</p>
            </div>

            {/* Service 2 */}
            <div className="bento-item">
              <span className="service-emoji">{services[1].emoji}</span>
              <h3>{services[1].title}</h3>
              <p className="small-text">{services[1].desc}</p>
            </div>

            {/* Service 3 */}
            <div className="bento-item">
              <span className="service-emoji">{services[2].emoji}</span>
              <h3>{services[2].title}</h3>
              <p className="small-text">{services[2].desc}</p>
            </div>

            {/* Accent Block */}
            <div className="bento-item col-span-2 accent-bg">
              <h3 className="accent-text">BEYOND CODE</h3>
              <p className="small-text">{personalInfo.about[1]}</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="hero-number">03</span>
            <h2 className="about-title">My <span className="outline-text">Expertise</span></h2>
          </motion.div>

          <div className="skills-categories-grid">
            {skillCategories.map((cat, i) => (
              <motion.div
                key={i}
                className="skill-category-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="category-header">
                  <span className="cat-emoji">{cat.emoji}</span>
                  <h3>{cat.title}</h3>
                </div>
                <div className="skill-pills">
                  {cat.items.map((skill, j) => (
                    <span key={j} className="skill-pill">{skill}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Work */}
      <section id="projects" className="section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="hero-number">04</span>
            <h2 className="about-title">Featured<br /><span className="outline-text">Projects</span></h2>
          </motion.div>
          <div className="project-grid-bento">
            {projects.map((p, i) => (
              <motion.div
                key={i}
                className="project-bento-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              >
                <div className="project-badge-mini">{p.id}</div>
                <div className="project-content-inner">
                  <span className="project-year-label">{p.year}</span>
                  <h3>{p.title}</h3>
                  <p className="small-text">{p.desc}</p>
                  <div className="project-tags">
                    {p.tags.map((t, j) => <span key={j} className="project-tag">{t}</span>)}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="section">
        <div className="container">
          <motion.div
            className="edu-section-dark"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="edu-title">ACADEMIC ARCHIVE</h2>
            <div className="edu-list">
              {education.map((e, i) => (
                <motion.div
                  key={i}
                  className="edu-item"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                >
                  <div className="edu-dot"></div>
                  <div className="edu-content">
                    <span className="edu-label">{e.status}</span>
                    <h3>{e.degree}</h3>
                    <p>{e.institution}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer / Contact */}
      <section id="contact" className="contact-footer">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="hero-number" style={{ opacity: 0.5 }}>05</span>
            <h2 className="footer-headline">
              Ready to build<br />
              <span className="outline-text">SOMETHING</span><br />
              <span className="highlight">Powerful?</span>
            </h2>
            <div className="footer-bottom-row">
              <div className="footer-brand">
                <div className="logo-box">V.</div>
                <p>Engineering digital excellence from Amravati to the world.</p>
              </div>
              <div className="footer-links">
                <motion.a href="mailto:vanshikasapariya428@gmail.com" whileHover={{ scale: 1.1, color: "var(--accent-1)" }}>
                  <i className="fas fa-envelope"></i> Email
                </motion.a>
                <motion.a href="#" whileHover={{ scale: 1.1, color: "var(--accent-1)" }}>
                  <i className="fab fa-linkedin"></i> LinkedIn
                </motion.a>
                <motion.a href="#" whileHover={{ scale: 1.1, color: "var(--accent-1)" }}>
                  <i className="fab fa-github"></i> GitHub
                </motion.a>
              </div>
            </div>
            <div className="copyright">
              <p>© 2025 Vanshika Sapariya. | Built for Performance & Elegance</p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default App
