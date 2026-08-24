import { useState } from "react";
const initialForm = { name: "", email: "", subject: "", message: "" };
export function Contact() {
  const [form, setForm] = useState(initialForm);
  const [sent, setSent] = useState(false);
  const handleSubmit = (event) => {
    event.preventDefault();
    setSent(true);
    setForm(initialForm);
  };
  return (
    <section className="contact" id="contact">
      <div className="container contact-inner">
        <div className="section-label">05 / CONTACT</div>
        <div className="contact-grid">
          <div>
            <p className="contact-kicker">Have a project in mind?</p>
            <h2 className="contact-title">
              Lets make it
              <br />
              <em>matter.</em>
            </h2>
            <p className="contact-note">
              Tell me a little about your project and I will get back to you
              soon.
            </p>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <label>
              Your name
              <input
                required
                value={form.name}
                onChange={(event) =>
                  setForm({ ...form, name: event.target.value })
                }
                placeholder="Jane Doe"
              />
            </label>
            <label>
              Email address
              <input
                required
                type="email"
                value={form.email}
                onChange={(event) =>
                  setForm({ ...form, email: event.target.value })
                }
                placeholder="jane@example.com"
              />
            </label>
            <label>
              Subject
              <input
                required
                value={form.subject}
                onChange={(event) =>
                  setForm({ ...form, subject: event.target.value })
                }
                placeholder="Lets work together"
              />
            </label>
            <label>
              Message
              <textarea
                required
                rows="4"
                value={form.message}
                onChange={(event) =>
                  setForm({ ...form, message: event.target.value })
                }
                placeholder="Tell me about your idea..."
              />
            </label>
            <button className="submit-button" type="submit">
              {sent ? "Message sent - thank you!" : "Send message ->"}
            </button>
          </form>
        </div>
        <div className="contact-footer">
          <p>&copy; 2026 Subham. Made with intent.</p>
          <div>
            <a href="https://www.linkedin.com/in/sarbasubham-tripathy-838122397/" target='_blank'>LinkedIn</a>
            <a href="#https://github.com/subhamtripathyit" target='_blank'>GitHub</a>
            <a href="https://x.com/SubhamTripIT" target='_blank'>Twitter</a>
          </div>
        </div>
      </div>
    </section>
  );
}
