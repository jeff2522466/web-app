// Fixed LandingPage.jsx - Simple & Clean
import React, { useState, useEffect } from 'react';
import "../../LandingPage.css";

const LandingPage = ({ onNavigateToListing, onNavigateToOrders }) => {
  const [currentCar, setCurrentCar] = useState(0);

  const hondaCars = [
    {
      id: 1,
      name: "Honda Civic Type R",
      price: "$43,795",
      horsepower: "315 HP",
      acceleration: "5.4s",
      topSpeed: "169 mph",
      image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      description: "The ultimate front-wheel drive performance machine with track-proven capabilities."
    },
    {
      id: 2,
      name: "Honda Accord Hybrid",
      price: "$32,545",
      horsepower: "204 HP",
      acceleration: "7.2s",
      topSpeed: "125 mph",
      image: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?ixlib=rb-4.0.3&auto=format&fit=crop&w=2069&q=80",
      description: "Sophisticated hybrid sedan with exceptional fuel efficiency and premium features."
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentCar((prev) => (prev + 1) % hondaCars.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="app-container">
      <nav className="navbar">
        <div className="nav-content">
          <div className="nav-logo">
            <span className="logo-icon">H</span>
            Honda Premium
          </div>
          <div className="nav-actions">
            <button className="btn btn-secondary" onClick={onNavigateToOrders}>
              My Orders
            </button>
            <button className="btn btn-primary" onClick={onNavigateToListing}>
              Explore Models
            </button>
          </div>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <div className="hero-badge">2024 Collection</div>
            <h1 className="hero-title">{hondaCars[currentCar].name}</h1>
            <p className="hero-subtitle">{hondaCars[currentCar].description}</p>
            
            <div className="hero-specs">
              <div className="spec">
                <span className="spec-value">{hondaCars[currentCar].horsepower}</span>
                <span className="spec-label">Power</span>
              </div>
              <div className="spec">
                <span className="spec-value">{hondaCars[currentCar].acceleration}</span>
                <span className="spec-label">0-60 mph</span>
              </div>
              <div className="spec">
                <span className="spec-value">{hondaCars[currentCar].topSpeed}</span>
                <span className="spec-label">Top Speed</span>
              </div>
            </div>

            <div className="hero-actions">
              <button className="btn btn-primary" onClick={onNavigateToListing}>
                Configure Yours
              </button>
              <button className="btn btn-secondary">
                Test Drive
              </button>
            </div>
          </div>

          <div className="hero-image">
            <img src={hondaCars[currentCar].image} alt={hondaCars[currentCar].name} />
          </div>
        </div>
      </section>

      <section className="features">
        <div className="features-container">
          <div className="section-header">
            <h2 className="section-title">Honda Innovation</h2>
            <p className="section-subtitle">
              Advanced technology and engineering excellence
            </p>
          </div>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Sport Hybrid</h3>
              <p>Intelligent Multi-Mode Drive with seamless electric and engine power</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🛡️</div>
              <h3>Honda Sensing®</h3>
              <p>Comprehensive suite of safety and driver-assistive technologies</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔧</div>
              <h3>VTEC Turbo</h3>
              <p>Advanced turbocharging with Variable Valve Timing for optimal performance</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;