import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom'; // Remove BrowserRouter import
import './App.css';

// Components
import Header from './components/Header';
import RoomCard from './components/RoomCard';
import ReservationForm from './components/ReservationForm';

// Pages
import Home from './pages/Home';
import Rooms from './pages/Rooms';
import Reservations from './pages/Reservations';
import Admin from './pages/Admin';
import Reports from './pages/Reports';
import Login from './pages/Login';

// Services
import { authAPI } from './services/api';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem('token');
    if (token) {
      setIsAuthenticated(true);
      setUser({ name: 'Admin' });
    }
  }, []);

  const handleLogin = async (credentials) => {
    try {
      // Implement your login logic here
      const response = await authAPI.login(credentials);
      localStorage.setItem('token', response.token);
      setIsAuthenticated(true);
      setUser({ name: 'Admin' });
      return true;
    } catch (error) {
      console.error('Login failed:', error);
      return false;
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsAuthenticated(false);
    setUser(null);
  };

  return (
    // Remove the Router wrapper - it's already in index.js
    <div className="App">
      <Header 
        isAuthenticated={isAuthenticated} 
        user={user} 
        onLogout={handleLogout} 
      />
      
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/rooms" element={<Rooms />} />
          <Route path="/reservations" element={<Reservations />} />
          <Route 
            path="/admin" 
            element={
              isAuthenticated ? <Admin /> : <Navigate to="/" replace />
            } 
          />
          <Route 
            path="/reports" 
            element={
              isAuthenticated ? <Reports /> : <Navigate to="/" replace />
            } 
          />
          <Route 
            path="/login" 
            element={
              !isAuthenticated ? (
                <Login onLogin={handleLogin} />
              ) : (
                <Navigate to="/" replace />
              )
            } 
          />
        </Routes>
      </main>
    </div>
  );
}

export default App;
