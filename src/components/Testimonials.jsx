import "./Testimonials.css";

function Testimonials() {
  return (
    <section className="testimonials">

      <h1 className="testimonial-title">
        VOICES OF INNOVARI
      </h1>

      <div className="testimonial-container">

        <div className="testimonial-card">
          <p>
            "Innovari inspires women to dream bigger and turn ideas into reality."
          </p>
        </div>

        <div className="testimonial-card">
          <p>
            "A community where future leaders collaborate and grow together."
          </p>
        </div>

        <div className="testimonial-card">
          <p>
            "Innovation thrives when women empower one another."
          </p>
        </div>

      </div>

    </section>
  );
}

export default Testimonials;