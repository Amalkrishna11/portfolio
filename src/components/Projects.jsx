
function Projects() {
  const projects = [
    {
      title: "AgriCart",
      category: "E-Commerce Web Application",
      description:
        "An agriculture-based e-commerce platform that connects farmers and customers. Users can explore agricultural products and manage purchases.",
      technologies: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
      github: "https://github.com/",
    },
    {
      title: "Disaster Relief Fund Management",
      category: "Blockchain-Based Application",
      description:
        "A transparent disaster relief fund management system that uses blockchain technology to track donations and fund distribution.",
      technologies: ["Python", "Django", "Blockchain", "Solidity", "MySQL"],
      github: "https://github.com/",
    },
  ];

  return (
    <section className="projects" id="projects">

      <div className="section-heading">
        <p>MY RECENT WORK</p>
        <h2>My <span>Projects</span></h2>
      </div>

      <div className="projects-container">

        {projects.map((project, index) => (
          <div className="project-card" key={index}>

            <div className="project-number">
              0{index + 1}
            </div>

            <h3>{project.title}</h3>

            <h4>{project.category}</h4>

            <p>{project.description}</p>

            <div className="technology-list">
              {project.technologies.map((tech, i) => (
                <span key={i}>{tech}</span>
              ))}
            </div>

            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="project-link"
            >
              GitHub Repository →
            </a>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Projects;
