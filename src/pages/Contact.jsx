
import { useState } from "react";

export default function Contact() {
  const [status, setStatus] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;

    if (!form.checkValidity()) {
      setStatus("Please complete all fields correctly.");
      form.reportValidity();
      return;
    }

    setStatus(
      "Form submitted successfully for this demo. No message has been sent to a server."
    );

    form.reset();
  }

  return (
    <section className="page narrow-page">
      <p className="eyebrow">GET IN TOUCH</p>

      <h1>Contact Us</h1>

      <p className="muted">
        Send us a question or share feedback about Weatherly.
      </p>

      <form className="contact-form" onSubmit={handleSubmit}>

        <div className="form-field">
          <label htmlFor="contact-name">Name</label>

          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="contact-email">Email</label>

          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="contact-message">Message</label>

          <textarea
            id="contact-message"
            name="message"
            rows="6"
            required
          />
        </div>

        <button className="primary-button" type="submit">
          Submit Message
        </button>

        {status && (
          <p className="form-status" role="status">
            {status}
          </p>
        )}

      </form>
    </section>
  );
}
