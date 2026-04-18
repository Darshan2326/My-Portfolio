import '../styles/Experience.css';

export function Experience() {
  const experiences = [
    {
      title: "Software Developer",
      company: "Vaps Technosoft Pvt. Ltd.",
      location: "Bengaluru, Karnataka",
      duration: "July 2025 - Present",
      description: [
        "Handling and coordinating with clients to deliver bug-free ERP software",
        "Performed manual and functional testing for quality assurance",
        "Debugged, tested, and improved performance of enterprise software",
        "Collaborated on scalable solutions and process improvements"
      ]
    },
    {
      title: "Flutter Developer Intern",
      company: "CodeBuzz",
      location: "Surat, Gujarat",
      duration: "Mar 2024 – Jun 2024",
      description: [
        "Developed scalable Flutter applications with performance optimization",
        "Integrated REST APIs and collaborated with backend teams",
        "Implemented GetX for efficient state management",
        "Worked with Firebase and deployment workflows",
        "Improved scalability of WellnessZ: My Coach application"
      ]
    },
    {
      title: "Education",
      company: "Jain University",
      location: "Bangalore",
      duration: "Aug 2023 – May 2025",
      description: [
        "M.Sc. Computer Science & IT",
        "Focus on cutting-edge technologies and practical development",
        "Mentored by Prof. Dr. M.N. Nachappa"
      ]
    }
  ];

  return (
    <section id="experience" className="experience">
      <div className="container">
        <h2 className="section-title">Experience</h2>
        <p className="section-subtitle">My professional journey</p>

        <div className="timeline">
          {experiences.map((exp, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <h3 className="exp-title">{exp.title}</h3>
                <p className="exp-company">{exp.company}</p>
                <p className="exp-meta">{exp.location} • {exp.duration}</p>
                <ul className="exp-description">
                  {exp.description.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
