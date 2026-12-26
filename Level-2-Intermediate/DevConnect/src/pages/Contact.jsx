import { useState } from "react";
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const { name, email, subject, message } = formData;

    const mailtoLink = `mailto:hello@devconnect.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    )}`;

    window.location.href = mailtoLink;
    setSubmitted(true);
  }

  return (
    <div className="contact-page">
      <section className="contact-hero">
        <span>GET IN TOUCH</span>
        <h1>
          Let's start a <span>conversation.</span>
        </h1>
        <p>
          Have a question, suggestion, or feedback?
          We'd love to hear from you.
        </p>
      </section>

      <section className="contact-container container">
        {/* Contact Information */}
        <div className="contact-info">
          <span className="contact-label">CONTACT</span>
          <h2>Let's connect.</h2>
          <p>
            Whether you have feedback or an idea to share,
            feel free to reach out.
          </p>

          <div className="contact-detail">
            <span className="contact-detail-icon">@</span>
            <div>
              <h3>Email</h3>
              <p>Use the contact form to send us a message.</p>
            </div>
          </div>

          <div className="contact-detail">
            <span className="contact-detail-icon">⌘</span>
            <div>
              <h3>Developer Community</h3>
              <p>Explore developers through GitHub.</p>
            </div>
          </div>

          <div className="contact-decoration">
            {"</>"}
          </div>
        </div>

        {/* Contact Form */}
        <div className="contact-form-card">
          <h2>Send a message</h2>
          <p className="form-description">
            Fill in the details below.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input
                id="subject"
                type="text"
                name="subject"
                placeholder="What is this about?"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="Write your message..."
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="contact-submit">
              Send Message <span>↗</span>
            </button>

            {submitted && (
              <p className="form-notice">
                Your email application should open with your message.
                Send it there to complete delivery.
              </p>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}

export default Contact;