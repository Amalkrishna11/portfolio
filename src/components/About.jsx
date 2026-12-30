
function About() {
  return (
    <section className="about" id="about">

      <div className="section-heading">
        <p>GET TO KNOW ME</p>
        <h2>About <span>Me</span></h2>
      </div>

      <div className="about-container">

        <div className="about-image">
          <div className="about-avatar">
            AK
          </div>
        </div>

        <div className="about-content">

          <h3>I'm Amal Krishna</h3>

          <h4>Python Full Stack Developer</h4>

          <p>
            I am a BCA final year student with a strong interest
            in web development and software development.
            I enjoy creating modern, user-friendly and responsive
            web applications.
          </p>

          <p>
            I have practical experience working with Python,
            Django, React, JavaScript, HTML, CSS and MySQL.
            I am passionate about learning new technologies
            and improving my programming skills.
          </p>

          <div className="about-details">
            <div>
              <strong>Name:</strong> Amal Krishna
            </div>

            <div>
              <strong>Degree:</strong> BCA
            </div>

            <div>
              <strong>Role:</strong> Python Full Stack Developer
            </div>

            <div>
              <strong>Location:</strong> Kerala, India
            </div>
          </div>

          <a href="#contact" className="primary-btn">
            Let's Talk
          </a>

        </div>

      </div>

    </section>
  );
}

export default About;
