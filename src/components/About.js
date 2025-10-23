import React, { useState } from 'react';
import './About.css';

const About = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    date: '',
    time: '',
    guests: 1,
    requests: ''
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
    alert('Reservation submitted successfully!');
    setFormData({
      name: '',
      email: '',
      date: '',
      time: '',
      guests: 1,
      requests: ''
    });
  };

  return (
    <div>
      <section className="about-page">
        <h1>About Us</h1>
        <div className="about-content">
          <img src="/images/store.jpg" alt="Inside Boca Dulce Coffee Shop" className="about-image" />
          <p>
            Boca Dulce, meaning <em>"sweet mouth"</em> in Spanish, is a cozy coffee shop dedicated to crafting beautiful coffee moments.
            The name reflects our passion for creating drinks and treats that leave a delightful taste and a warm feeling with every sip.
            Our beans are sourced ethically, roasted with care, and brewed to perfection.
            Whether you're here for a quiet morning coffee or a lively afternoon with friends,
            we make sure every cup tells a story.
          </p>
        </div>

        <div className="reservation-container">
          <section className="reservation-form">
            <h2>Make a Reservation</h2>
            <form onSubmit={handleSubmit}>
              <label htmlFor="name">Full Name</label><br />
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              /><br />

              <label htmlFor="email">Email</label><br />
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              /><br />

              <label htmlFor="date">Date</label><br />
              <input
                type="date"
                id="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
              /><br />

              <label htmlFor="time">Time</label><br />
              <input
                type="time"
                id="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                required
              /><br />

              <label htmlFor="guests">Number of Guests</label><br />
              <input
                type="number"
                id="guests"
                name="guests"
                min="1"
                max="20"
                value={formData.guests}
                onChange={handleChange}
                required
              /><br />

              <label htmlFor="requests">Special Requests</label><br />
              <textarea
                id="requests"
                name="requests"
                rows="4"
                placeholder="Anything we should know?"
                value={formData.requests}
                onChange={handleChange}
              ></textarea><br />

              <button type="submit">Reserve Now</button>
            </form>
          </section>
        </div>
      </section>
    </div>
  );
};

export default About;