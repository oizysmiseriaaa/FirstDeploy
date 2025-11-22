import React, { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  function handleChange(e) {
    const { name, value } = e.target
    setForm((s) => ({ ...s, [name]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    // mock submission
    setTimeout(() => setSent(true), 300)
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <section id="contact" className="contact-page">
      <h2>Let’s Connect</h2>
      <p className="lead">I’m open to opportunities that help me learn more about IT and apply my skills in digital and technical tasks.</p>

      <div className="contact-container">
        <div className="contact-info">
          <h4>Contact Information</h4>
          <p><span className="contact-icon">📍</span> Zone 1, San Isidro, Bombon, Camarines Sur</p>
          <p><span className="contact-icon">📧</span> shean.javier123@gmail.com</p>
          <p><span className="contact-icon">📱</span> 0994 579 6848</p>

          <h4>Social Media</h4>
          <div className="social-links">
            <a href="https://www.facebook.com/sheananika.javier" target="_blank" rel="noopener noreferrer">Facebook</a>
            <a href="https://github.com/oizysmiseriaaa" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://www.instagram.com/oizys_miseriaa/" target="_blank" rel="noopener noreferrer">Instagram</a>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <input name="name" value={form.name} onChange={handleChange} placeholder="Name" required />
          <input name="email" value={form.email} onChange={handleChange} type="email" placeholder="Email" required />
          <textarea name="message" value={form.message} onChange={handleChange} placeholder="Message" rows={6} required />
          <div className="form-actions">
            <button type="submit">Send Message</button>
          </div>

          {sent && <div className="sent-msg">Message sent successfully. I’ll get back to you soon.</div>}
        </form>
      </div>
    </section>
  )
}
