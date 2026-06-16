import "./Stats.css";

function Stats() {
  return (
    <section className="stats">

      <h1 className="stats-title">
        OUR IMPACT
      </h1>

      <div className="stats-container">

        <div className="stat-card">
          <h2>500+</h2>
          <p>Participants</p>
        </div>

        <div className="stat-card">
          <h2>50+</h2>
          <p>Women Leaders</p>
        </div>

        <div className="stat-card">
          <h2>20+</h2>
          <p>Events</p>
        </div>

        <div className="stat-card">
          <h2>100+</h2>
          <p>Innovators</p>
        </div>

      </div>

    </section>
  );
}

export default Stats;