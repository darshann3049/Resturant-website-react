import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section className="section">
      <div className="container">
        <h1>Contact Us</h1>
        <p className="muted">Visit us in Brooklyn or send a message below.</p>

        <div style={{ marginBottom: "50px" }}>
          <iframe
            title="Tokyo Ramen Bar Location"
            width="100%"
            height="400"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3026.471842603886!2d-73.98357032414777!3d40.6635909714006!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25b035985038f%3A0x6d9f64d045d6560!2s349%207th%20Ave%2C%20Brooklyn%2C%20NY%2011215!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
            style={{ border: 0, borderRadius: "8px" }}
            allowFullScreen=""
            loading="lazy"
          />
        </div>

        {submitted ? (
          <p style={{ textAlign: "center", fontSize: "1.2rem", color: "#e63946" }}>
            ✅ Message sent! We'll get back to you soon.
          </p>
        ) : (
          <form className="contact-form" onSubmit={handleSubmit}>
            <label>Name</label>
            <input
              type="text"
              placeholder="Your Name"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <label>Email</label>
            <input
              type="email"
              placeholder="Email Address"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <label>Message</label>
            <textarea
              rows="5"
              placeholder="How can we help?"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
            <button className="btn" type="submit">Send Message</button>
          </form>
        )}
      </div>
    </section>
  );
}