import '../styles/Projects.css';

export function Projects() {
  const projects = [
    {
      title: "Zencart E-commerce App",
      category: "Mobile App",
      description: "A scalable e-commerce application connecting users with wholesalers in Karnataka",
      technologies: ["Flutter", "Firebase", "SQL", "GetX", "REST API"],
      highlights: [
        "Built ready-to-deploy e-commerce platform",
        "Designed user-friendly UI with balanced performance",
        "Used GetX for optimized state management",
        "Team: 4 Members | Mentor: Prof. Dr. M.N. Nachappa"
      ],
      color: "#FF6B6B"
    },
    {
      title: "Crypto Exchanger Bot",
      category: "Blockchain Project",
      description: "Discord bot for peer-to-peer cryptocurrency exchange with verification",
      technologies: ["JavaScript", "MongoDB", "PayPal API", "Blockchain"],
      highlights: [
        "Hackathon project connecting crypto enthusiasts",
        "Built frontend with JavaScript, HTML, CSS",
        "Integrated Discord verification for security",
        "Team: 4 Members"
      ],
      color: "#4ECDC4"
    },
    {
      title: "Sweet Shop Management System",
      category: "Full Stack",
      description: "Complete CRUD management system with role-based access and JWT auth",
      technologies: ["React.js", "FastAPI", "MongoDB", "JWT", "Vercel", "Render"],
      highlights: [
        "Frontend: React with CRUD operations and protected routes",
        "Backend: FastAPI with authentication and inventory management",
        "Deployed on Vercel (Frontend) & Render (Backend)",
        "Implemented CI/CD with GitHub integration"
      ],
      color: "#95E1D3"
    },
    {
      title: "WellnessZ: My Coach",
      category: "Mobile Application",
      description: "Wellness coaching application built with Flutter for iOS and Android",
      technologies: ["Flutter", "Dart", "Firebase", "GetX"],
      highlights: [
        "Performance optimization for scalability",
        "Clean architecture and best practices",
        "Smooth user experience across devices",
        "Active deployment and maintenance"
      ],
      color: "#FFE66D"
    }
  ];

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>
        <p className="section-subtitle">Innovative solutions I've built</p>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card" style={{ '--accent-color': project.color }}>
              <div className="project-header">
                <span className="project-category">{project.category}</span>
                <div className="project-color-accent"></div>
              </div>
              
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>
              
              <div className="project-tech">
                {project.technologies.map((tech, idx) => (
                  <span key={idx} className="tech-badge">{tech}</span>
                ))}
              </div>

              <ul className="project-highlights">
                {project.highlights.map((highlight, idx) => (
                  <li key={idx}>{highlight}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
