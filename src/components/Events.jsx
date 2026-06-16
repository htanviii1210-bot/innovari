import "./Events.css";

function Events() {
  return (
    <section className="events">

      <h1 className="events-title">
        EVENTS & INITIATIVES
      </h1>

      <div className="event-container">

        <div className="event-card">
          <h2>🏆 Startup Competitions</h2>
          <p>
            Encouraging aspiring women entrepreneurs to pitch innovative ideas.
          </p>
        </div>

        <div className="event-card">
          <h2>🚀 Workshops</h2>
          <p>
            Hands-on learning experiences guided by industry experts.
          </p>
        </div>

        <div className="event-card">
          <h2>🌱 Mentorship Programs</h2>
          <p>
            Connecting future leaders with experienced mentors.
          </p>
        </div>

        <div className="event-card">
          <h2>🤝 Networking Sessions</h2>
          <p>
            Creating opportunities for collaboration and growth.
          </p>
        </div>

      </div>

    </section>
  );
}

export default Events;