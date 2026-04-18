import '../styles/Contact.css';

export function Contact() {
  const contactInfo = [
    {
      icon: "📞",
      title: "Phone",
      value: "+91 8866004137",
      link: "tel:+918866004137"
    },
    {
      icon: "📧",
      title: "Email",
      value: "darshan.ramani.099@gmail.com",
      link: "mailto:darshan.ramani.099@gmail.com"
    },
    {
      icon: "💼",
      title: "LinkedIn",
      value: "Connect on LinkedIn",
      link: "https://linkedin.com"
    },
    {
      icon: "🐙",
      title: "GitHub",
      value: "View My Projects",
      link: "https://github.com"
    }
  ];

  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-subtitle">Let's connect and build something amazing together</p>

        <div className="contact-grid">
          {contactInfo.map((info, index) => (
            <a 
              key={index} 
              href={info.link} 
              className="contact-card"
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="contact-icon">{info.icon}</div>
              <h3 className="contact-title">{info.title}</h3>
              <p className="contact-value">{info.value}</p>
              <span className="contact-arrow">→</span>
            </a>
          ))}
        </div>

        <div className="contact-cta">
          <p>Whether you have a project in mind or just want to chat, feel free to reach out!</p>
          <a href="mailto:darshan.ramani.099@gmail.com" className="btn btn-primary btn-large">
            Send Me an Email
          </a>
        </div>
      </div>
    </section>
  );
}
