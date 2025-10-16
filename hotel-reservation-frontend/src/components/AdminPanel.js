// components/AdminPanel.js
import React, { useState, useEffect } from 'react';
import { roomAPI } from '../services/api';

const AdminPanel = () => {
  const [rooms, setRooms] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingRoom, setEditingRoom] = useState(null);
  const [newRoom, setNewRoom] = useState({
    roomNumber: '',
    type: '',
    price: '',
    available: true
  });

  useEffect(() => {
    loadRooms();
  }, []);

  const loadRooms = async () => {
    const data = await roomAPI.getAllRooms();
    setRooms(data);
  };

  const handleCreateRoom = async (e) => {
    e.preventDefault();
    await roomAPI.createRoom(newRoom);
    setShowForm(false);
    setNewRoom({ roomNumber: '', type: '', price: '', available: true });
    loadRooms();
  };

  const handleUpdateRoom = async (e) => {
    e.preventDefault();
    await roomAPI.updateRoom(editingRoom.id, editingRoom);
    setEditingRoom(null);
    loadRooms();
  };

  const handleDeleteRoom = async (id) => {
    if (window.confirm('Are you sure you want to delete this room?')) {
      await roomAPI.deleteRoom(id);
      loadRooms();
    }
  };

  const handleToggleAvailability = async (id, currentAvailability) => {
    await roomAPI.updateRoomAvailability(id, !currentAvailability);
    loadRooms();
  };

  return (
    <div>
      <h2>Admin Panel - Room Management</h2>

      <button onClick={() => setShowForm(!showForm)}>
        {showForm ? 'Cancel' : 'Add New Room'}
      </button>

      {showForm && (
        <form onSubmit={handleCreateRoom}>
          <h3>Create New Room</h3>
          <input
            type="text"
            placeholder="Room Number"
            value={newRoom.roomNumber}
            onChange={(e) => setNewRoom({...newRoom, roomNumber: e.target.value})}
          />
          <input
            type="text"
            placeholder="Type"
            value={newRoom.type}
            onChange={(e) => setNewRoom({...newRoom, type: e.target.value})}
          />
          <input
            type="number"
            placeholder="Price"
            value={newRoom.price}
            onChange={(e) => setNewRoom({...newRoom, price: e.target.value})}
          />
          <button type="submit">Create</button>
        </form>
      )}

      {editingRoom && (
        <form onSubmit={handleUpdateRoom}>
          <h3>Edit Room</h3>
          <input
            type="text"
            value={editingRoom.roomNumber}
            onChange={(e) => setEditingRoom({...editingRoom, roomNumber: e.target.value})}
          />
          <input
            type="text"
            value={editingRoom.type}
            onChange={(e) => setEditingRoom({...editingRoom, type: e.target.value})}
          />
          <input
            type="number"
            value={editingRoom.price}
            onChange={(e) => setEditingRoom({...editingRoom, price: e.target.value})}
          />
          <button type="submit">Update</button>
          <button type="button" onClick={() => setEditingRoom(null)}>Cancel</button>
        </form>
      )}

      <table>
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
              <td>{room.available ? 'Yes' : 'No'}</td>
              <td>
                <button onClick={() => setEditingRoom(room)}>Edit</button>
                <button onClick={() => handleDeleteRoom(room.id)}>Delete</button>
                <button onClick={() => handleToggleAvailability(room.id, room.available)}>
                  Toggle Availability
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminPanel;