import '../styles/Skills.css';

export function Skills() {
  const skillCategories = [
    {
      title: "Mobile Development",
      icon: "📱",
      skills: ["Flutter", "Dart", "FlutterFlow", "XML", "Java"]
    },
    {
      title: "Web Development",
      icon: "🌐",
      skills: ["JavaScript", "React.js", "HTML", "CSS", "AWS"]
    },
    {
      title: "Backend Development",
      icon: "⚙️",
      skills: ["Python FastAPI", "REST APIs", "MongoDB", "MySQL", "SQLite"]
    },
    {
      title: "DevOps & Tools",
      icon: "🚀",
      skills: ["Docker", "CI/CD", "Jenkins", "Git", "GitHub"]
    },
    {
      title: "Testing & QA",
      icon: "🧪",
      skills: ["Automation Testing", "Manual Testing", "Selenium", "Test Cases"]
    },
    {
      title: "Other Skills",
      icon: "✨",
      skills: ["GetX", "Firebase", "API Integration", "N8N Automation", "Gen AI"]
    }
  ];

  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2 className="section-title">Technical Skills</h2>
        <p className="section-subtitle">Expertise across multiple tech stacks</p>

        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-card">
              <div className="skill-icon">{category.icon}</div>
              <h3 className="skill-title">{category.title}</h3>
              <div className="skill-list">
                {category.skills.map((skill, idx) => (
                  <span key={idx} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
