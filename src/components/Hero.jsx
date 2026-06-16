import "./Hero.css";
import heroImage from "../assets/INNOVARI.png";
import innovariLogo from "../assets/inologo.png";
import sndtLogo from "../assets/sndtlogo.png";

function Hero() {
  return (
    <section className="hero">

      <div className="overlay"></div>

      <img
        src={heroImage}
        alt="Innovari Community"
        className="hero-image"
      />

      <div className="hero-content">

        <h2>Welcome to</h2>
        <div className="partner-strip">
  <span>In collaboration with</span>

  <div className="logos">
    <img src={innovariLogo} alt="Innovari" />
    <span className="x">×</span>
    <img src={sndtLogo} alt="SNDT" />
  </div>
</div>

        <div className="title-container">

          <h1 className="main-title">
            INNOVARI
          </h1>

          <h1 className="reflection">
            INNOVARI
          </h1>

        </div>

        <p>
          Empowering Women Entrepreneurs Through Innovation
        </p>

        <div className="hero-buttons">

          <button className="orange-btn">
            Explore Events
          </button>

          <button className="green-btn">
            Join Community
          </button>
          <h3 className="quote">
          "Where Ideas Meet Impact"
          </h3>

        </div>

      </div>

    </section>
  );
}

export default Hero;