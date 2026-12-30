function Home(){
    return(
        <section className="home" id ="home">
            <div className="home,content">
                <p className="welcome">WELCOME TO MY PORTFOLIO</p>
                <h1>
                    Hi, I'm <span>Amalkrishna</span>
                </h1>
                <h2>Python Full Stack Developer</h2>
                <p className="home-description"> 
                    I am a BCA student and aspiring Python Full Stack Developer.
                    I enjoy building modern websites and Web applications using Python, django ,react and javascript.
                </p>

                <div className="home-buttons">
                    <a href="" className="primary-btn">view my project</a>
                    <a href="" className="secondary-btn">contact me</a>

<a
  href="/resume.pdf"
  download="Amal_Krishna_Resume.pdf"
  className="secondary-btn"
>
  Download Resume ↓
</a>


                </div>

                <div className="social-links">
                    <a href="" target="_blank" rel="noreferrer">GitHub</a>
                    <a href="" target="_blank" rel="noreferrer">LinkedIn</a>

                </div>
            </div>
            <div className="Home-image">
                <div className="profile-circle">AK</div>

            </div>
            </section>
    );
}

export default Home;