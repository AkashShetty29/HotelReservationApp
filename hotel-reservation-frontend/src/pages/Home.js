import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div>
      <div className="page-header">
        <h1>Welcome to Our Hotel</h1>
        <p>Experience luxury and comfort with our premium accommodations</p>
      </div>

      <div className="card">
        <h2>About Our Hotel</h2>
        <p style={{ marginBottom: '1.5rem' }}>
          We offer the finest rooms and services to make your stay unforgettable. 
          Whether you're here for business or leisure, we have the perfect room for you.
        </p>
        
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <Link to="/rooms" className="btn btn-primary">
            View Rooms
          </Link>
          <Link to="/reservations" className="btn">
            My Reservations
          </Link>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginTop: '2rem' }}>
        <div className="card">
          <h3>🏨 Luxury Rooms</h3>
          <p>Spacious and comfortable rooms with modern amenities</p>
        </div>
        <div className="card">
          <h3>💰 Best Prices</h3>
          <p>Competitive pricing with no hidden fees</p>
        </div>
        <div className="card">
          <h3>⚡ Easy Booking</h3>
          <p>Simple and fast reservation process</p>
        </div>
      </div>
    </div>
  );
};

export default Home;