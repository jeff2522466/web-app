import React, { useState } from "react";

const Listing = ({ onNavigateToLanding, onNavigateToOrders, onAddOrder }) => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [selectedCar, setSelectedCar] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const hondaCars = [
    {
      id: 1,
      name: "Honda Civic Type R",
      price: "$43,795",
      horsepower: "315 HP",
      acceleration: "5.4s",
      topSpeed: "169 mph",
      image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      description: "The ultimate front-wheel drive performance machine with track-proven capabilities.",
      category: "Performance"
    },
    {
      id: 2,
      name: "Honda Accord Hybrid",
      price: "$32,545",
      horsepower: "204 HP",
      acceleration: "7.2s",
      topSpeed: "125 mph",
      image: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?ixlib=rb-4.0.3&auto=format&fit=crop&w=2069&q=80",
      description: "Sophisticated hybrid sedan with exceptional fuel efficiency and premium features.",
      category: "Hybrid"
    },
    {
      id: 3,
      name: "Honda CR-V Sport",
      price: "$36,600",
      horsepower: "190 HP",
      acceleration: "8.0s",
      topSpeed: "118 mph",
      image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?ixlib=rb-4.0.3&auto=format&fit=crop&w=2064&q=80",
      description: "Versatile SUV with sporty styling and advanced hybrid technology.",
      category: "SUV"
    },
    {
      id: 4,
      name: "Honda Pilot TrailSport",
      price: "$48,350",
      horsepower: "285 HP",
      acceleration: "7.0s",
      topSpeed: "115 mph",
      image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2071&q=80",
      description: "A rugged, family-ready SUV with all-terrain capabilities and spacious 3-row seating.",
      category: "SUV"
    },
  ];

  const categories = ["all", "Performance", "Hybrid", "SUV"];

  const filteredCars = hondaCars.filter(car => {
    const matchesCategory = selectedCategory === "all" || car.category === selectedCategory;
    const matchesSearch = car.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="app-container">
      <nav className="navbar">
        <div className="nav-content">
          <div className="nav-logo">
            <div className="logo-icon">H</div>
            <span>Honda Premium</span>
          </div>
          <div className="nav-actions">
            <button className="btn btn-secondary" onClick={onNavigateToOrders}>
              My Orders
            </button>
            <button className="btn btn-primary" onClick={onNavigateToLanding}>
              Back to Home
            </button>
          </div>
        </div>
      </nav>

      <section className="hero" style={{ minHeight: '60vh', padding: '120px 0 80px 0' }}>
        <div className="hero-content">
          <div className="hero-text" style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
            <div className="hero-badge">Premium Lineup</div>
            <h1 className="hero-title">Honda Premium Collection</h1>
            <p className="hero-subtitle">
              Discover our complete range of innovative Honda vehicles with cutting-edge technology and exceptional performance
            </p>
            <div className="hero-specs">
              <div className="spec">
                <span className="spec-value">{hondaCars.length}+</span>
                <span className="spec-label">Models</span>
              </div>
              <div className="spec">
                <span className="spec-value">All</span>
                <span className="spec-label">Categories</span>
              </div>
              <div className="spec">
                <span className="spec-value">2024</span>
                <span className="spec-label">Latest</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="filter-section">
        <div className="filter-content">
          <div className="search-box">
            <input
              type="text"
              placeholder="Search Honda models..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            <div className="search-icon">🔍</div>
          </div>
          <div className="filter-tabs">
            {categories.map(category => (
              <button
                key={category}
                className={`filter-tab ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category === "all" ? "All Models" : category}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="cars-section">
        <div className="cars-container">
          <div className="cars-header">
            <h2 className="section-title">
              {selectedCategory === "all" ? "All Honda Models" : `${selectedCategory} Models`}
            </h2>
            <p className="section-subtitle">
              {filteredCars.length} {filteredCars.length === 1 ? 'premium model' : 'premium models'} available
            </p>
          </div>

          {filteredCars.length === 0 ? (
            <div className="no-results">
              <div className="no-results-icon">🚗</div>
              <h3 className="no-results-title">No models found</h3>
              <p className="no-results-description">
                Try adjusting your search criteria or browse all models
              </p>
              <button 
                className="btn btn-primary"
                onClick={() => { setSearchTerm(""); setSelectedCategory("all"); }}
              >
                View All Models
              </button>
            </div>
          ) : (
            <div className="cars-grid">
              {filteredCars.map(car => (
                <div key={car.id} className="car-card">
                  <div className="car-image-container">
                    <img src={car.image} alt={car.name} className="car-image" />
                    <div className="car-category">{car.category}</div>
                    <div className="car-overlay">
                      <button 
                        className="btn btn-primary"
                        onClick={() => {
                          setSelectedCar(car);
                          setShowOrderModal(true);
                        }}
                      >
                        Quick View
                      </button>
                    </div>
                  </div>
                  <div className="car-content">
                    <div className="car-header">
                      <h3 className="car-name">{car.name}</h3>
                      <div className="car-price">{car.price}</div>
                    </div>
                    <p className="car-description">{car.description}</p>
                    <div className="car-specs">
                      <div className="spec">
                        <span className="spec-icon">⚡</span>
                        <span className="spec-value">{car.horsepower}</span>
                        <span className="spec-label">Power</span>
                      </div>
                      <div className="spec">
                        <span className="spec-icon">🚀</span>
                        <span className="spec-value">{car.acceleration}</span>
                        <span className="spec-label">0-60 mph</span>
                      </div>
                      <div className="spec">
                        <span className="spec-icon">🏁</span>
                        <span className="spec-value">{car.topSpeed}</span>
                        <span className="spec-label">Top Speed</span>
                      </div>
                    </div>
                    <div className="car-actions">
                      <button 
                        className="btn btn-primary"
                        onClick={() => {
                          setSelectedCar(car);
                          setShowOrderModal(true);
                        }}
                      >
                        Configure & Order
                      </button>
                      <button className="btn btn-secondary">
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {showOrderModal && selectedCar && (
        <OrderModal 
          car={selectedCar}
          onConfirm={(orderData) => {
            onAddOrder({
              car: selectedCar,
              customer: orderData,
              status: "pending",
              orderDate: new Date().toISOString()
            });
            setShowOrderModal(false);
          }}
          onClose={() => setShowOrderModal(false)}
        />
      )}
    </div>
  );
};

const OrderModal = ({ car, onConfirm, onClose }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) {
      alert("Please fill in all required fields");
      return;
    }
    onConfirm(formData);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h3 className="modal-title">Inquire About {car.name}</h3>
          <button onClick={onClose} className="modal-close">
            ✕
          </button>
        </div>

        <div className="car-summary">
          <div className="car-summary-content">
            <img src={car.image} alt={car.name} className="car-summary-image" />
            <div className="car-summary-details">
              <h4 className="car-summary-name">{car.name}</h4>
              <p className="car-summary-price">{car.price}</p>
              <div className="car-summary-specs">
                <span>{car.horsepower}</span>
                <span>•</span>
                <span>{car.acceleration} 0-60</span>
                <span>•</span>
                <span>{car.topSpeed}</span>
              </div>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="order-form">
          <div className="form-group">
            <label className="form-label">Full Name *</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              className="form-input"
              placeholder="John Doe"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Email Address *</label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
              className="form-input"
              placeholder="john@example.com"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Phone Number *</label>
            <input
              type="tel"
              required
              value={formData.phone}
              onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
              className="form-input"
              placeholder="+1 (555) 123-4567"
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              Submit Order Request
            </button>
            <button type="button" onClick={onClose} className="btn btn-secondary">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Listing;