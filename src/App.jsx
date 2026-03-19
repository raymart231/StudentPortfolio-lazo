import './App.css'
import { useEffect, useMemo, useState } from 'react'

function App() {
  const themes = useMemo(
    () => [
      { id: 'pink', label: 'Pink' },
      { id: 'red', label: 'Red' },
      { id: 'blue', label: 'Blue' },
      { id: 'green', label: 'Green' },
      { id: 'orange', label: 'Orange' },
      { id: 'yellow', label: 'Yellow' },
    ],
    [],
  )

  const [themeId, setThemeId] = useState(() => {
    const saved = localStorage.getItem('portfolio-theme')
    return saved || 'blue'
  })

  useEffect(() => {
    document.documentElement.dataset.theme = themeId
    localStorage.setItem('portfolio-theme', themeId)
  }, [themeId])

  const themeLabel = themes.find((t) => t.id === themeId)?.label ?? 'Theme'

  const student = {
    name: 'Raymart James Lazo',
    role: 'BSIT Student',
    location: 'Seabreeze Subdivision, Brgy. Tayamaan, Mamburao, Occidental Mindoro',
    email: 'raymartjameslazo@gmail.com',
  }

  const locationMapUrl = `https://www.google.com/maps?q=${encodeURIComponent(
    student.location,
  )}&gl=PH`

  const skills = {
    languages: ['HTML', 'CSS', 'JavaScript', 'React', 'PHP'],
    toolsAndFrameworks: [
      'React.js',
      'Vite',
      'Git & GitHub',
      'VS Code',
      'Node.js (basic)',
      'Turin',
    ],
    platforms: ['Windows', 'Chrome DevTools'],
  }

  const projects = [
    {
      title: 'Student Web Portfolio (React)',
      type: 'Academic',
      role: 'Designer & Developer',
      tech: ['React.js', 'Vite', 'CSS'],
      logo: '/project-portfolio.svg',
      description:
        'A responsive portfolio site that presents my profile, skills, projects, and reflections for our midterm requirement.',
    },
    {
      title: 'Activity 1: HTML/CSS Portfolio',
      type: 'Academic',
      role: 'Designer & Developer',
      tech: ['HTML', 'CSS', 'JavaScript (optional)'],
      logo: '/project-portfolio.svg',
      description:
        'My initial portfolio built with plain HTML/CSS, later converted into a React-based project.',
    },
    {
      title: 'Bus Transportation System',
      type: 'Academic',
      role: 'Developer',
      tech: ['HTML', 'CSS', 'JavaScript', 'Database (SQL)'],
      logo: '/project-bus.svg',
      description:
        'A system for managing bus information, routes/schedules, and student records to support monitoring and organized transport operations.',
    },
    {
      title: 'Payment System for Organizations and Clubs',
      type: 'Academic',
      role: 'Developer',
      tech: ['Web App', 'CRUD', 'Database (SQL)'],
      logo: '/project-payment.svg',
      description:
        'A web-based payment tracking system for organizations and clubs that records member payments, generates summaries, and supports transparent collection monitoring.',
    },
    {
      title: 'Assessment of Stress Levels Among OMSC Students',
      type: 'Academic',
      role: 'Researcher / Developer',
      tech: ['Survey', 'Data Collection', 'Data Analysis'],
      logo: '/project-stress.svg',
      description:
        'A study that gathers and analyzes student responses to assess stress levels and identify common factors affecting OMSC students.',
    },
  ]

  return (
    <div className="app">
      <a className="skipLink" href="#home">
        Skip to content
      </a>

      <header className="topbar">
        <div className="container topbarInner">
          <div className="brand">
            <img
              className="brandLogo"
              src="/omsc-logo.png"
              alt="Occidental Mindoro State College logo"
              width="38"
              height="38"
            />
            <div className="brandText">
              <div className="brandName">{student.name}</div>
              <div className="brandRole">{student.role}</div>
            </div>
          </div>

          <div className="topbarActions">
            <nav className="nav" aria-label="Primary">
              <a href="#home">Home</a>
              <a href="#about">About</a>
              <a href="#skills">Skills</a>
              <a href="#projects">Projects</a>
              <a href="#reflection">Reflection</a>
            </nav>

            <button
              type="button"
              className="themeButton"
              onClick={() => {
                const idx = themes.findIndex((t) => t.id === themeId)
                const next = themes[(idx + 1) % themes.length]
                setThemeId(next.id)
              }}
              title="Change color theme"
            >
              <span className="themeSwatch" aria-hidden="true" />
              Theme: {themeLabel}
            </button>
          </div>
        </div>
      </header>

      <main>
        <section id="home" className="section heroSection">
          <div className="container heroGrid">
            <div className="heroText">
              <p className="pill">
                <span className="dot" aria-hidden="true" />
                Midterm Project • Student Web Portfolio (React.js)
              </p>
              <h1 className="title">
                Hi, I’m <span className="accent">{student.name}</span>.
              </h1>
              <p className="lead">
                I am a student. I like making websites. I want to learn
                full-stack development step by step.
              </p>
              <div className="heroMeta">
                <div className="metaItem">
                  <span className="metaLabel">Location</span>
                  <a
                    className="metaValue link"
                    href={locationMapUrl}
                    target="_blank"
                    rel="noreferrer"
                    title="Open location in Google Maps"
                  >
                    {student.location}
                  </a>
                </div>
                <div className="metaItem">
                  <span className="metaLabel">Email</span>
                  <a className="metaValue link" href={`mailto:${student.email}`}>
                    {student.email}
                  </a>
                </div>
              </div>

              <div className="ctaRow">
                <a className="button primary" href="#projects">
                  View projects
                </a>
                <a className="button ghost" href="#about">
                  About me
                </a>
              </div>
            </div>

            <aside className="heroCard" aria-label="Profile card">
              <img
                className="profilePhoto"
                src="/profile.png"
                alt="Profile photo of Raymart James Lazo"
                width="256"
                height="256"
              />
              <div className="cardBody">
                <h2 className="cardTitle">Personal introduction</h2>
                <p className="cardText">
                  Hi! I’m {student.name}. I am a BSIT student. I love
                  technology. I enjoy creating simple systems. I am learning
                  programming and web development. I am also learning system
                  design. I like exploring new ideas in technology. I enjoy
                  building projects step by step. I am hardworking. I am willing
                  to learn new skills. I want to improve every day. I want to
                  become a skilled IT professional in the future.
                </p>
              </div>
            </aside>
          </div>
        </section>

        <section id="about" className="section">
          <div className="container">
            <div className="sectionHead">
              <h2>About Me</h2>
              <p>My interests, goals, and biggest accomplishment so far.</p>
            </div>

            <div className="grid2">
              <div className="card">
                <h3 className="cardTitle">Interests & Goals</h3>
                <p className="cardText">
                  I like technology. I enjoy building simple systems. I want to
                  help people using technology. I want to learn more about
                  programming and web development. My goal is to become a good
                  IT professional. I want to improve my skills every day.
                </p>
                <div className="divider" />
                <h3 className="cardTitle">Area of interest</h3>
                <p className="cardText">
                  I like <strong>Web Development</strong>. I enjoy creating
                  websites. I am also learning backend and database.
                </p>
              </div>

              <div className="card">
                <h3 className="cardTitle">Biggest accomplishment</h3>
                <p className="cardText">
                  My biggest accomplishment is the{' '}
                  <strong>OMSCync QR Code-Based Web Portal</strong>. It is a
                  student attendance system. It is used during school events.
                  This project helped me improve my skills.
                </p>
                <div className="divider" />
                <h3 className="cardTitle">Design decisions & justification</h3>
                <p className="cardText">
                  This portfolio uses a single-page layout with a fixed navbar
                  for quick section navigation. I used cards and consistent
                  spacing to make the content easy to scan, and a simple accent
                  color to highlight important information without distracting
                  from readability.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="section alt">
          <div className="container">
            <div className="sectionHead">
              <h2>Skills</h2>
              <p>Programming languages and tools/frameworks I use.</p>
            </div>

            <div className="grid3">
              <div className="card">
                <h3 className="cardTitle">Programming languages</h3>
                <ul className="chips">
                  {skills.languages.map((s) => (
                    <li key={s} className="chip">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="card">
                <h3 className="cardTitle">Tools / frameworks / platforms</h3>
                <ul className="chips">
                  {skills.toolsAndFrameworks.map((s) => (
                    <li key={s} className="chip">
                      {s}
                    </li>
                  ))}
                  {skills.platforms.map((s) => (
                    <li key={s} className="chip subtle">
                      {s}
                    </li>
                  ))}
                </ul>
                <p className="hint">
                  Required: React.js is included here.
                </p>
              </div>

              <div className="card">
                <h3 className="cardTitle">What I’m improving next</h3>
                <p className="cardText">
                  I want to improve my web development skills. I want to learn
                  more about React.js. I want to get better at backend
                  programming and databases. I also want to learn how to make
                  websites faster and more interactive. I want to practice
                  problem-solving and coding every day.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="section">
          <div className="container">
            <div className="sectionHead">
              <h2>Projects</h2>
              <p>
                Academic or personal projects with my role and technologies
                used.
              </p>
            </div>

            <div className="projectsGrid">
              {projects.map((p) => (
                <article className="card projectCard" key={p.title}>
                  <div className="projectTop">
                    <div className="projectHeading">
                      {p.logo ? (
                        <img
                          className="projectLogo"
                          src={p.logo}
                          alt=""
                          aria-hidden="true"
                          width="28"
                          height="28"
                        />
                      ) : null}
                      <h3 className="cardTitle">{p.title}</h3>
                    </div>
                    <span className="badge">{p.type}</span>
                  </div>
                  <p className="cardText">{p.description}</p>
                  <div className="projectMeta">
                    <div>
                      <p className="smallLabel">My role</p>
                      <p className="plain">{p.role}</p>
                    </div>
                    <div>
                      <p className="smallLabel">Technologies</p>
                      <ul className="chips compact">
                        {p.tech.map((t) => (
                          <li key={t} className="chip">
                            {t}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="reflection" className="section alt">
          <div className="container">
            <div className="sectionHead">
              <h2>Reflection</h2>
              <p>What I learned in Full-stack & React, and what I want next.</p>
            </div>

            <div className="grid2">
              <div className="card">
                <h3 className="cardTitle">
                  Concepts I learned (Full-stack + React.js)
                </h3>
                <p className="cardText">
                  I learned about Full-Stack Development, which means building
                  both the front-end and back-end of a website. I learned how to
                  use React.js to create interactive websites. I learned about
                  components, props, state, and JSX in React. I also learned how
                  to connect the front-end to the back-end. I learned how to
                  make websites dynamic, responsive, and user-friendly.
                </p>
              </div>

              <div className="card">
                <h3 className="cardTitle">
                  Concepts I still want to learn further
                </h3>
                <p className="cardText">
                  I want to learn more about React Hooks and advanced state
                  management. I want to learn about backend frameworks,
                  databases, and APIs. I also want to learn how to deploy
                  websites and make them live online. I want to improve my
                  coding skills and learn how to make more complex applications.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footerInner">
          <p className="footerText">
            © 2026 Raymart James Lazo | Web Developer | BSIT Student
          </p>
          <a className="link" href="#home">
            Back to top
          </a>
        </div>
      </footer>
    </div>
  )
}

export default App
