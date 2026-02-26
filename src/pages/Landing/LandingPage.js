import React from 'react';
import { Link } from 'react-router-dom';
import './LandingPage.css';

const LandingPage = () => {
  return (
    <div className="landing-container">
      <header className="hero">
        <h1>ManeMade Food Delivery</h1>
        <p>Delicious meals delivered fast.</p>
        <div className="actions">
          <Link to="/register" className="btn">
            Get Started
          </Link>
          <Link to="/login" className="btn outline">
            Login
          </Link>
        </div>
      </header>
    </div>
  );
};

export default LandingPage;
