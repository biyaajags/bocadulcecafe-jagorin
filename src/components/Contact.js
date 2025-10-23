import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    alert('Message sent successfully!');
    setFormData({
      name: '',
      email: '',
      message: ''
    });
  };

  return (
    <div>
      <section className="contact-page">
        <h1>Contact Us</h1>
        <p className="contact-subtitle">We'd love to hear from you! Fill out the form below or visit us at our shop.</p>

        <div className="contact-container">
          <form className="contact-form" onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <textarea
              name="message"
              placeholder="Your Message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>
            <button type="submit">Send Message</button>
          </form>

          <div className="contact-info">
            <h2>Visit Us</h2>
            <p>123 Coffee Street, Cabuyao City, Laguna</p>
            <p>📞 (0912) 345-6789</p>
            <p>📧 hello@bocadulce.com</p>
            <img src="/images/store.jpg" alt="Map location" className="map-image" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;