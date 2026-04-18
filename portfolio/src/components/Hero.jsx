import '../styles/Hero.css';
import profileImg from '../assets/profile1.jpg';

export function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-background">
        <div className="gradient-orb orb1"></div>
        <div className="gradient-orb orb2"></div>
        <div className="gradient-orb orb3"></div>
      </div>
      
      <div className="hero-content">
        <div className="hero-copy">
          <h1 className="hero-title">
            <span className="highlight">Darshan Ramani</span>
          </h1>
          <p className="hero-subtitle">Software Developer | Flutter Expert | DevOps Engineer</p>
          
          <p className="hero-description">
            Building high-performance mobile and web applications with clean design, scalable backend systems, and reliable DevOps workflows.
          </p>

          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">View My Work</a>
            <a href="#contact" className="btn btn-secondary">Contact Me</a>
          </div>

          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">1+</span>
              <span className="stat-label">Years Experience</span>
            </div>
            <div className="stat">
              <span className="stat-number">5+</span>
              <span className="stat-label">Major Projects</span>
            </div>
            <div className="stat">
              <span className="stat-number">10+</span>
              <span className="stat-label">Tech Skills</span>
            </div>
          </div>
        </div>

        <div className="hero-photo-card">
          <img src={profileImg} alt="Profile photo" className="hero-photo" />
        </div>
      </div>

      <div className="scroll-indicator">
        <span>Scroll to explore</span>
        <div className="scroll-icon">
          <span></span>
        </div>
      </div>
    </section>
  );
}
