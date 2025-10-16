// pages/Admin.js
import React, { useState, useEffect } from 'react';
import { roomAPI } from '../services/api';
import './Admin.css';

const Admin = () => {
  const [rooms, setRooms] = useState([]);
  const [showRoomForm, setShowRoomForm] = useState(false);
  const [editingRoom, setEditingRoom] = useState(null);
  const [newRoom, setNewRoom] = useState({
    roomNumber: '',
    type: '',
    price: '',
    available: true
  });

  useEffect(() => {
    fetchRooms();
  }, []);

  const fetchRooms = async () => {
    try {
      const data = await roomAPI.getAllRooms();
      setRooms(data);
    } catch (error) {
      console.error('Error fetching rooms:', error);
      alert('Error fetching rooms'); // Using alert for now
    }
  };

  const handleCreateRoom = async (e) => {
    e.preventDefault();
    try {
      await roomAPI.createRoom(newRoom);
      alert('Room created successfully!');
      setShowRoomForm(false);
      setNewRoom({ roomNumber: '', type: '', price: '', available: true });
      fetchRooms();
    } catch (error) {
      console.error('Error creating room:', error);
      alert('Error creating room');
    }
  };

  const handleUpdateRoom = async (e) => {
    e.preventDefault();
    try {
      await roomAPI.updateRoom(editingRoom.id, editingRoom);
      alert('Room updated successfully!');
      setEditingRoom(null);
      fetchRooms();
    } catch (error) {
      console.error('Error updating room:', error);
      alert('Error updating room');
    }
  };

  const handleDeleteRoom = async (id) => {
    if (window.confirm('Are you sure you want to delete this room?')) {
      try {
        await roomAPI.deleteRoom(id);
        alert('Room deleted successfully!');
        fetchRooms();
      } catch (error) {
        console.error('Error deleting room:', error);
        alert('Error deleting room');
      }
    }
  };

  const handleToggleAvailability = async (id, currentAvailability) => {
    try {
      await roomAPI.updateRoomAvailability(id, !currentAvailability);
      alert('Room availability updated!');
      fetchRooms();
    } catch (error) {
      console.error('Error updating room availability:', error);
      alert('Error updating room availability');
    }
  };

  return (
    <div className="admin-page">
      <h1>Admin Panel</h1>
      
      {/* Room Management */}
      <section className="room-management">
        <div className="section-header">
          <h2>Room Management</h2>
          <button 
            onClick={() => setShowRoomForm(true)}
            className="btn-primary"
          >
            Add New Room
          </button>
        </div>

        {/* Room List */}
        <div className="rooms-list">
          <table className="rooms-table">
            <thead>
              <tr>
                <th>Room Number</th>
                <th>Type</th>
                <th>Price</th>
                <th>Available</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {rooms.map(room => (
                <tr key={room.id}>
                  <td>{room.roomNumber}</td>
                  <td>{room.type}</td>
                  <td>${room.price}</td>
                  <td>
                    <span className={`availability ${room.available ? 'available' : 'unavailable'}`}>
                      {room.available ? 'Yes' : 'No'}
                    </span>
                  </td>
                  <td className="actions">
                    <button 
                      onClick={() => setEditingRoom(room)}
                      className="btn-edit"
                    >
                      Edit
                    </button>
                    <button 
                      onClick={() => handleToggleAvailability(room.id, room.available)}
                      className={room.available ? 'btn-warning' : 'btn-success'}
                    >
                      {room.available ? 'Make Unavailable' : 'Make Available'}
                    </button>
                    <button 
                      onClick={() => handleDeleteRoom(room.id)}
                      className="btn-delete"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Add Room Modal */}
      {showRoomForm && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Add New Room</h3>
            <form onSubmit={handleCreateRoom}>
              <div className="form-group">
                <label>Room Number:</label>
                <input 
                  type="text" 
                  value={newRoom.roomNumber}
                  onChange={(e) => setNewRoom({...newRoom, roomNumber: e.target.value})}
                  required 
                />
              </div>
              <div className="form-group">
                <label>Type:</label>
                <input 
                  type="text" 
                  value={newRoom.type}
                  onChange={(e) => setNewRoom({...newRoom, type: e.target.value})}
                  required 
                />
              </div>
              <div className="form-group">
                <label>Price:</label>
                <input 
                  type="number" 
                  value={newRoom.price}
                  onChange={(e) => setNewRoom({...newRoom, price: e.target.value})}
                  required 
                />
              </div>
              <div className="form-actions">
                <button type="submit" className="btn-primary">Create Room</button>
                <button 
                  type="button" 
                  onClick={() => setShowRoomForm(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Room Modal */}
      {editingRoom && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Edit Room</h3>
            <form onSubmit={handleUpdateRoom}>
              <div className="form-group">
                <label>Room Number:</label>
                <input 
                  type="text" 
                  value={editingRoom.roomNumber}
                  onChange={(e) => setEditingRoom({...editingRoom, roomNumber: e.target.value})}
                  required 
                />
              </div>
              <div className="form-group">
                <label>Type:</label>
                <input 
                  type="text" 
                  value={editingRoom.type}
                  onChange={(e) => setEditingRoom({...editingRoom, type: e.target.value})}
                  required 
                />
              </div>
              <div className="form-group">
                <label>Price:</label>
                <input 
                  type="number" 
                  value={editingRoom.price}
                  onChange={(e) => setEditingRoom({...editingRoom, price: e.target.value})}
                  required 
                />
              </div>
              <div className="form-actions">
                <button type="submit" className="btn-primary">Update Room</button>
                <button 
                  type="button" 
                  onClick={() => setEditingRoom(null)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Admin;