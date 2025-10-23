import React from 'react';
import heroImage from '../assets/images/hero-image.webp';
import './Home.css';

const Home = () => {
  return (
    <div>
      <section className="hero fade-in" style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${heroImage})`, backgroundRepeat: 'no-repeat', backgroundPosition: 'center center', backgroundSize: 'cover' }}>
        <div className="hero-content">
          <h1>Welcome to <span>Boca Dulce</span></h1>
          <p className="tagline">Sip the Sweetness. Where Coffee Meets Dessert.</p>
          <a href="#menu" className="btn">Explore Menu</a>
        </div>
      </section>

      <section className="featured fade-in">
        <h2>Taste Happiness in Every Cup</h2>
        <div className="cards">
          <div className="card slide-up">
            <img src="/images/latte.jpg" alt="Caramel Latte Bliss" />
            <h3>Caramel Latte Bliss</h3>
            <p>Sweet caramel swirls with creamy milk foam.</p>
          </div>
          <div className="card slide-up">
            <img src="/images/mocha.jpg" alt="Chocolate Mocha Dream" />
            <h3>Chocolate Mocha Dream</h3>
            <p>Rich cocoa with espresso, like a hug in a cup.</p>
          </div>
          <div className="card slide-up">
            <img src="/images/strawberry.jpg" alt="Strawberry Latte Kiss" />
            <h3>Strawberry Latte Kiss</h3>
            <p>Sweet berries blended into silky milk.</p>
          </div>
        </div>
      </section>

      <section className="dashboard fade-in">
        <div className="stat">
          <h3>250+</h3>
          <p>Sweet Cups Served Daily</p>
        </div>
        <div className="stat">
          <h3>50+</h3>
          <p>Dessert-Inspired Recipes</p>
        </div>
        <div className="stat">
          <h3>100%</h3>
          <p>Sweet Smiles Guaranteed</p>
        </div>
      </section>

      <footer>
        <p>© 2025 Boca Dulce Coffee Shop | Sweetness Brewed Daily</p>
      </footer>
    </div>
  );
};

export default Home;