
function Skills() {
  const skills = [
    { name: "HTML", level: "90%", percentage: 90 },
    { name: "CSS", level: "85%", percentage: 85 },
    { name: "JavaScript", level: "75%", percentage: 75 },
    { name: "Python", level: "85%", percentage: 85 },
    { name: "Django", level: "80%", percentage: 80 },
    { name: "React JS", level: "70%", percentage: 70 },
    { name: "MySQL", level: "80%", percentage: 80 },
    { name: "Git & GitHub", level: "70%", percentage: 70 },
  ];

  return (
    <section className="skills" id="skills">

      <div className="section-heading">
        <p>MY TECHNICAL ABILITIES</p>
        <h2>My <span>Skills</span></h2>
      </div>

      <div className="skills-container">

        {skills.map((skill, index) => (
          <div className="skill-card" key={index}>

            <div className="skill-info">
              <h3>{skill.name}</h3>
              <span>{skill.level}</span>
            </div>

            <div className="progress-bar">
              <div
                className="progress"
                style={{ width: skill.percentage + "%" }}
              ></div>
            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Skills;
