// components/Header.js
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';

const Header = ({ isAuthenticated, user, onLogout }) => {
  const location = useLocation();

  return (
    <header className="header">
      <div className="header-brand">
        <Link to="/" className="brand-link">
          <h1>Hotel Reservation System</h1>
        </Link>
      </div>
      
      <nav className="header-nav">
        <Link 
          to="/" 
          className={location.pathname === '/' ? 'nav-link active' : 'nav-link'}
        >
          Home
        </Link>
        <Link 
          to="/rooms" 
          className={location.pathname === '/rooms' ? 'nav-link active' : 'nav-link'}
        >
          Rooms
        </Link>
        <Link 
          to="/reservations" 
          className={location.pathname === '/reservations' ? 'nav-link active' : 'nav-link'}
        >
          Reservations
        </Link>
        
        {isAuthenticated && (
          <>
            <Link 
              to="/admin" 
              className={location.pathname === '/admin' ? 'nav-link active' : 'nav-link'}
            >
              Admin
            </Link>
            <Link 
              to="/reports" 
              className={location.pathname === '/reports' ? 'nav-link active' : 'nav-link'}
            >
              Reports
            </Link>
          </>
        )}
      </nav>
      
      <div className="header-user">
        {isAuthenticated ? (
          <div className="user-info">
            <span>Welcome, {user?.name}</span>
            <button onClick={onLogout} className="logout-btn">
              Logout
            </button>
          </div>
        ) : (
          <Link to="/login" className="login-btn">
            Login
          </Link>
        )}
      </div>
    </header>
  );
};

export default Header;