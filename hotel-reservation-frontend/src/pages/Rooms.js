import React, { useState, useEffect } from 'react';
import RoomCard from '../components/RoomCard';
import { roomAPI } from '../services/api';
import './Rooms.css'; // Make sure to create this CSS file

const Rooms = () => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchRooms();
  }, []);

  const fetchRooms = async () => {
    try {
      setLoading(true);
      setError('');
      // Remove the .data since our API returns the data directly
      const roomsData = await roomAPI.getAllRooms();
      setRooms(roomsData);
    } catch (error) {
      const errorMessage = 'Failed to load rooms: ' + (error.message || 'Unknown error');
      setError(errorMessage);
      console.error('Error fetching rooms:', error);
      // Remove the addNotification call and use alert instead
      alert('Failed to load rooms. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const filteredRooms = rooms.filter(room => {
    if (filter === 'available') return room.available;
    if (filter === 'booked') return !room.available;
    return true;
  });

  if (loading) {
    return (
      <div className="rooms-page">
        <div className="page-header">
          <h1>Our Rooms</h1>
          <p>Choose from our selection of luxurious rooms</p>
        </div>
        <div className="loading">Loading rooms...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rooms-page">
        <div className="page-header">
          <h1>Our Rooms</h1>
          <p>Choose from our selection of luxurious rooms</p>
        </div>
        <div className="error-message">
          {error}
          <button 
            onClick={fetchRooms}
            className="btn-primary"
            style={{ marginTop: '1rem' }}
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rooms-page">
      <div className="page-header">
        <h1>Our Rooms</h1>
        <p>Choose from our selection of luxurious rooms</p>
      </div>

      <div className="rooms-controls">
        <div className="controls-header">
          <div className="rooms-count">
            <strong>{filteredRooms.length}</strong> rooms found
          </div>
          <div className="controls-actions">
            <select 
              value={filter} 
              onChange={(e) => setFilter(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Rooms</option>
              <option value="available">Available Only</option>
              <option value="booked">Booked Only</option>
            </select>
            <button onClick={fetchRooms} className="btn-secondary">
              Refresh
            </button>
          </div>
        </div>
      </div>

      <div className="rooms-grid">
        {filteredRooms.map(room => (
          <RoomCard key={room.id} room={room} />
        ))}
      </div>

      {filteredRooms.length === 0 && (
        <div className="no-rooms-message">
          <h3>No rooms found</h3>
          <p>Try changing your filter criteria</p>
        </div>
      )}
    </div>
  );
};

export default Rooms;