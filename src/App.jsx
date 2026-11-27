import React from "react";

const skills = [
  {
    title: "Languages",
    items: ["Java", "Python", "JavaScript", "SQL"],
  },
  {
    title: "Frontend",
    items: ["HTML5", "CSS3", "React.js"],
  },
  {
    title: "Database",
    items: ["MySQL", "SQLite"],
  },
  {
    title: "Tools",
    items: ["Git", "GitHub", "VS Code"],
  },
];

const projects = [
  {
    number: "01",
    title: "College Management System",
    description:
      "A web-based system designed to manage student information and college administration.",
    technologies: ["Java", "SQL", "Database"],
  },
  {
    number: "02",
    title: "Recipe Finder App",
    description:
      "A recipe discovery application that helps users explore meal ideas and recipes.",
    technologies: ["React", "JavaScript", "CSS"],
  },
  {
    number: "03",
    title: "Personal Portfolio",
    description:
      "A modern portfolio website showcasing my skills, projects, and professional journey.",
    technologies: ["React", "Vite", "CSS"],
  },
];

function App() {
  return (
    <div className="portfolio">
      <header className="navbar">
        <a href="#home" className="logo">
          DS<span>.</span>
        </a>

        <nav>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#contact" className="nav-button">
            Contact ↗
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <p className="availability">
              <span className="green-dot"></span>
              AVAILABLE FOR OPPORTUNITIES
            </p>

            <p className="intro">HELLO, I'M</p>

            <h1>
              Dharmendra
              <br />
              <span>Singh.</span>
            </h1>

            <h3>
              MCA Student <span>/</span> Aspiring Software Developer
            </h3>

            <p className="hero-description">
              I build thoughtful digital experiences and turn ideas into
              functional, user-friendly applications. Currently learning,
              creating, and growing one project at a time.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-button">
                Explore My Work ↗
              </a>

              <a href="#contact" className="secondary-button">
                Get in Touch →
              </a>
            </div>

            <div className="social-links">
              <a
                href="https://github.com/Dharmendrasingh12"
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>

              <a
                href="https://www.linkedin.com/in/dharmendra-singh-0b4534299/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-card">
              <div className="visual-label">
                <span>DS / DEVELOPER</span>
                <span>001 — 026</span>
              </div>

              <div className="orbit orbit-one"></div>
              <div className="orbit orbit-two"></div>

              <div className="monogram">
                D<span>S</span>
              </div>

              <div className="visual-bottom">
                CODE · CREATE · REPEAT
              </div>
            </div>

            <div className="visual-caption">
              <span>FOCUS</span>
              <strong>WEB DEVELOPMENT</strong>
              <span>01 / 05</span>
            </div>
          </div>
        </section>

        <section className="section" id="about">
          <div className="section-heading">
            <span className="section-number">01</span>

            <h2>
              A little about
              <br />
              <em>my approach.</em>
            </h2>
          </div>

          <div className="about-grid">
            <h3>
              I'm a developer in progress, with a passion for building useful
              and clean digital products.
            </h3>

            <div>
              <p>
                As an MCA student at GLA University, I am strengthening my
                foundation in programming, databases, and web development.
              </p>

              <p>
                I enjoy solving problems, learning new technologies, and
                transforming ideas into practical applications.
              </p>

              <p>
                My goal is to keep learning, write better code, and contribute
                to meaningful software projects.
              </p>
            </div>
          </div>

          <div className="stats">
            <div>
              <h3>03+</h3>
              <p>PROJECTS</p>
            </div>

            <div>
              <h3>04+</h3>
              <p>TECH AREAS</p>
            </div>

            <div>
              <h3>∞</h3>
              <p>THINGS TO LEARN</p>
            </div>
          </div>
        </section>

        <section className="section" id="skills">
          <div className="section-heading">
            <span className="section-number">02</span>

            <h2>
              Tools of
              <br />
              <em>the trade.</em>
            </h2>
          </div>

          <div className="skills-list">
            {skills.map((skill, index) => (
              <div className="skill-row" key={skill.title}>
                <span className="skill-number">
                  0{index + 1}
                </span>

                <h3>{skill.title}</h3>

                <div className="skill-tags">
                  {skill.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="section" id="projects">
          <div className="section-heading">
            <span className="section-number">03</span>

            <h2>
              Selected
              <br />
              <em>projects.</em>
            </h2>
          </div>

          <div className="project-list">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <span className="project-number">
                  {project.number}
                </span>

                <div className="project-content">
                  <h3>{project.title}</h3>

                  <p>{project.description}</p>

                  <div className="project-tags">
                    {project.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>
                </div>

                <a
                  href="https://github.com/Dharmendrasingh12"
                  target="_blank"
                  rel="noreferrer"
                  className="project-arrow"
                  aria-label={`View ${project.title}`}
                >
                  ↗
                </a>
              </article>
            ))}
          </div>

          <div className="github-note">
            <span className="green-dot"></span>
            MORE PROJECTS ARE IN PROGRESS

            <a
              href="https://github.com/Dharmendrasingh12"
              target="_blank"
              rel="noreferrer"
            >
              VISIT GITHUB ↗
            </a>
          </div>
        </section>

        <section className="section" id="education">
          <div className="section-heading">
            <span className="section-number">04</span>

            <h2>
              The learning
              <br />
              <em>journey.</em>
            </h2>
          </div>

          <div className="education-list">
            <div className="education-item">
              <span>2026 — 2028</span>

              <div>
                <h3>Master of Computer Applications</h3>
                <p>GLA University · Mathura, India</p>
                <small>Currently Pursuing</small>
              </div>
            </div>

            <div className="education-item">
              <span>2023 — 2026</span>

              <div>
                <h3>Bachelor of Computer Applications</h3>
                <p>GLA University · Mathura, India</p>
                <small>CPI 7.4</small>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-container">
            <p className="contact-label">
              05 / CONTACT
            </p>

            <h2>
              Let's make
              <br />
              <em>something</em> happen.
            </h2>

            <a
              className="email-link"
              href="mailto:dharmendra.singh_bca23@gla.ac.in"
            >
              dharmendra.singh_bca23@gla.ac.in ↗
            </a>

            <div className="contact-details">
              <div>
                <span>PHONE</span>
                <a href="tel:+919520931928">
                  +91 95209 31928
                </a>
              </div>

              <div>
                <span>LOCATION</span>
                <strong>Mathura, India</strong>
              </div>

              <div>
                <span>CONNECT</span>
                <a
                  href="https://github.com/Dharmendrasingh12"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub ↗
                </a>
                <a
                  href="https://www.linkedin.com/in/dharmendra-singh-0b4534299/"
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn ↗
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a href="#home" className="logo">
          DS<span>.</span>
        </a>

        <p>© 2026 DHARMENDRA SINGH</p>

        <a href="#home">BACK TO TOP ↑</a>
      </footer>
    </div>
  );
}

export default App;