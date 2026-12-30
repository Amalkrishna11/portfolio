
function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    const name = formData.get("name");
    const email = formData.get("email");
    const subject = formData.get("subject");
    const message = formData.get("message");

    const mailtoLink = `mailto:YOUR_EMAIL@example.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    )}`;

    window.location.href = mailtoLink;
  };

  return (
    <section className="contact" id="contact">

      <div className="section-heading">
        <p>GET IN TOUCH</p>
        <h2>Contact <span>Me</span></h2>
      </div>

      <div className="contact-container">

        <div className="contact-info">

          <h3>Let's Work Together</h3>

          <p>
            Have a project idea or an opportunity?
            Feel free to contact me. I would love to hear from you!
          </p>

          <div className="contact-item">
            <span>📧</span>
            <div>
              <h4>Email</h4>
              <p>YOUR_EMAIL@example.com</p>
            </div>
          </div>

          <div className="contact-item">
            <span>📍</span>
            <div>
              <h4>Location</h4>
              <p>Kerala, India</p>
            </div>
          </div>

          <div className="contact-item">
            <span>💻</span>
            <div>
              <h4>GitHub</h4>
              <a href="https://github.com/" target="_blank" rel="noreferrer">
                Visit My GitHub
              </a>
            </div>
          </div>

        </div>

        <form className="contact-form" onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
          />

          <input
            type="text"
            name="subject"
            placeholder="Subject"
            required
          />

          <textarea
            name="message"
            placeholder="Write Your Message"
            rows="6"
            required
          ></textarea>

          <button type="submit" className="primary-btn">
            Send Message
          </button>

        </form>

      </div>

    </section>
  );
}

export default Contact;
