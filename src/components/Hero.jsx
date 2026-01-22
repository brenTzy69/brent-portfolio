import profile from "../assets/profile.JPG";

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-text">
        <p>Hello, I'm</p>
        <h1>Brent Perginan <br /> L. Oclarit</h1>

        <h3>
          3rd Year IT Student • Gamer • Movie Enthusiast
        </h3>

        <p style={{maxWidth:"500px", marginTop:"15px"}}>
          I am passionate about application development, UI/UX design, and emerging technologies. 
          I enjoy creating systems and websites that are functional, user-friendly, and visually appealing.
        </p>

        <button className="hero-btn">More About Me</button>
      </div>

      <div className="hero-img">
        <img src={profile} alt="Brent" />
      </div>
    </section>
  );
}

export default Hero;
