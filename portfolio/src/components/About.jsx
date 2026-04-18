import '../styles/About.css';

export function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        
        <div className="about-content">
          <div className="about-text">
            <p className="about-intro">
              I'm a results-driven Software Developer with 1+ year of experience building high-performance mobile and web applications. I'm passionate about creating scalable, user-friendly solutions using cutting-edge technologies.
            </p>
            
            <p className="about-description">
              My expertise spans across multiple domains:
            </p>

            <ul className="about-highlights">
              <li>
                <span className="highlight-icon">📱</span>
                <span><strong>Mobile Development:</strong> Flutter & Dart - Building scalable, performant apps</span>
              </li>
              <li>
                <span className="highlight-icon">🌐</span>
                <span><strong>Web Development:</strong> React.js & JavaScript - Creating interactive UIs</span>
              </li>
              <li>
                <span className="highlight-icon">⚙️</span>
                <span><strong>Backend:</strong> Python FastAPI, REST APIs, MongoDB & MySQL</span>
              </li>
              <li>
                <span className="highlight-icon">🚀</span>
                <span><strong>DevOps:</strong> Docker, CI/CD, Jenkins, AWS deployment</span>
              </li>
              <li>
                <span className="highlight-icon">🧪</span>
                <span><strong>Testing:</strong> Automation, Manual Testing, Selenium</span>
              </li>
            </ul>

            <p className="about-closing">
              I love learning new technologies and contributing to impactful projects. Currently pursuing M.Sc. in Computer Science & IT with a passion for solving complex problems.
            </p>
          </div>

          <div className="about-stats">
            <div className="stat-card">
              <span className="stat-value">1+</span>
              <span className="stat-name">Year Experience</span>
            </div>
            <div className="stat-card">
              <span className="stat-value">5+</span>
              <span className="stat-name">Projects Completed</span>
            </div>
            <div className="stat-card">
              <span className="stat-value">7</span>
              <span className="stat-name">Tech Stacks</span>
            </div>
            <div className="stat-card">
              <span className="stat-value">100%</span>
              <span className="stat-name">Dedicated</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
