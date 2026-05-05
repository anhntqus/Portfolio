//import './styles/style.css'
import './scss/style.scss'

import { NavLink, Route, Routes } from 'react-router-dom'
import Contact from './pages/Contact.jsx'
import Experience from './pages/Experience.jsx'
import Project from './pages/Project.jsx'

const Anh_Avatar_SRC = 'https://anhntqus.github.io/MyCV/ntqanh.jpg'

const skills = {
  'Languages & Frameworks': ['C#.NET', 'Java', 'Python', 'ReactJS', 'JavaScript', 'Material UI'],

  'Back end & APIs': ['ASP.NET Core Web API', 'ASP.NET API', '.NET 8'],

  'Data': ['SQL Server', 'SQLite', 'Oracle'],

  'Tools & platforms': [
    'Visual Studio',
    'VS Code',
    'Cursor',
    'Git',
    'Microsoft Visual SourceSafe',
    'Android Studio',
    'Azure SQL Database',
    'Azure App Service',
    'SAP Crystal Reports ',
  ],
}

const education = [
  {
    school: 'Industrial University of Ho Chi Minh City',
    degree: "Bachelor's Degree in Computer Science",
    detail: 'Academic focus on software engineering fundamentals and applied development.',
  },
  {
    school: "Central Pennsylvania's Community College",
    degree: 'Associate Degree in Web Development & Design',
    detail: 'Coursework spanning modern web stacks, interface design, and full-stack project work.',
  },
]

function HomePage() {
  return (
    <>
      <header id="top" className="cv-panel">
        <div className="container">
          <div className="row align-items-center gy-4">
            <div className="col-md-auto text-center text-md-start">
              <img
                className="cv-panel-avatar rounded-circle"
                src={Anh_Avatar_SRC}
                width="144"
                height="144"
                alt="Anh Nguyen"
              />
            </div>
            <div className="col-md">
              <p className="text-uppercase small text-white-50 mb-1 letter-spacing-1">
                Portfolio
              </p>
              <h1 className="display-5 fw-bold mb-2">Anh Nguyen</h1>
              <p className="lead text-white-75 mb-3">
                Full-stack Developer | React, .NET & SQL - Delivering scalable Web and Windows applications for enterprise environments.
              </p>
              <div className="d-flex flex-wrap gap-2">
                <a className="btn btn-primary btn-sm" target="_blank" href="https://www.linkedin.com/in/anh-ntq/">
                  <i className="bi bi-linkedin me-2" aria-hidden="true" />
                  LinkedIn
                </a>
                <a
                  className="btn btn-secondary btn-sm" target="_blank" href="https://github.com/anhntqus">
                  <i className="bi bi-github me-2" aria-hidden="true" />
                  GitHub
                </a>
                <a
                  className="btn btn-success btn-sm" target="_blank" href="https://meritpages.com/anhntq">
                  <i className="bi bi-mortarboard-fill me-2" aria-hidden="true" />
                  Meritpages
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main>

        {/* About */}
        <section id="about" className="cv-section">
          <div className="container">
            <h2 className="cv-section-title">About</h2>
            <div className="row justify-content-center">
              <div className="col-lg-9">
                <p className="lead text-secondary mb-0">
                  Enterprise Software Developer with a decade of expertise in .NET and SQL Server. I am leveraging a deep background in Windows-based systems to build robust, scalable web applications using React and ASP.NET Core.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Technical skills */}
        <section id="skills" className="cv-section cv-section-technical-skills">
          <div className="container">
            <h2 className="cv-section-title">Technical skills</h2>
            <div className="row g-4">
              {Object.entries(skills).map(([group, items]) => (
                <div className="col-md-6 col-xl-3" key={group}>
                  <div className="card cv-card border-0 shadow-sm h-100">
                    <div className="card-body">
                      <h3 className="h6 text-primary text-uppercase small fw-bold mb-3">{group}</h3>
                      <div className="d-flex flex-wrap gap-2">
                        {items.map((s) => (
                          <span className="badge rounded-pill text-bg-light border" key={s}>
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Education */}
        <section id="education" className="cv-section">
          <div className="container">
            <h2 className="cv-section-title">Education</h2>
            <div className="row g-4">
              {education.map((ed) => (
                <div className="col-md-6" key={ed.degree}>
                  <div className="card cv-card border-0 shadow-sm h-100">
                    <div className="card-body p-4">
                      <div className="d-flex gap-3">
                        <span className="cv-timeline-dot" aria-hidden />
                        <div>
                          <p className="text-primary text-uppercase small fw-semibold mb-1">{ed.school}</p>
                          <h3 className="h5">{ed.degree}</h3>
                          <p className="text-secondary mb-0">{ed.detail}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="cv-footer py-4">
        <div className="container text-center small">
          <p className="mb-1">© {new Date().getFullYear()} Anh Nguyen. All rights reserved.</p>

          <div className="d-flex justify-content-center gap-3 mt-2">
            <a
              href="https://www.linkedin.com/in/anh-ntq/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-info"
            >
              <i className="bi bi-linkedin fs-5" aria-hidden="true" />
            </a>
            <a
              href="https://github.com/anhntqus"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-info"
            >
              <i className="bi bi-github fs-5" aria-hidden="true" />
            </a>
            <a
              href="https://meritpages.com/anhntq"
              target="_blank"
              rel="noreferrer"
              aria-label="Meritpages"
              className="text-info"
            >
              <i className="bi bi-mortarboard-fill fs-5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>

    </>
  )
}

function App() {
  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary fixed-top shadow-sm">
        <div className="container">
          <NavLink className="navbar-brand fw-semibold" to="/">
            Anh Nguyen
          </NavLink>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navMain"
            aria-controls="navMain"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse" id="navMain">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0 gap-lg-1">
              <li className="nav-item">
                <NavLink className="nav-link" to="/">
                  Home
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/experience">
                  Experience
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/project">
                  Project
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/contact">
                  Contact
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/project" element={<Project />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </>
  )
}

export default App
