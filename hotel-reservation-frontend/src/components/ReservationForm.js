import React, { useState, useEffect } from 'react';
import { reservationAPI, roomAPI } from '../services/api';
import './ReservationForm.css';

const ReservationForm = ({ room, reservation, onSuccess, onCancel }) => {
  const [formData, setFormData] = useState({
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    checkInDate: '',
    checkOutDate: '',
    roomId: '',
    totalAmount: 0
  });
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(false);
  const [nights, setNights] = useState(0);
  const [pricePerNight, setPricePerNight] = useState(0);

  useEffect(() => {
    if (reservation) {
      // Editing existing reservation
      setFormData({
        customerName: reservation.customerName || '',
        customerEmail: reservation.customerEmail || '',
        customerPhone: reservation.customerPhone || '',
        checkInDate: reservation.checkInDate ? reservation.checkInDate.split('T')[0] : '',
        checkOutDate: reservation.checkOutDate ? reservation.checkOutDate.split('T')[0] : '',
        roomId: reservation.roomId || (reservation.room ? reservation.room.id : ''),
        totalAmount: reservation.totalAmount || 0
      });
      
      if (reservation.room) {
        setPricePerNight(reservation.room.price || 0);
      }
    } else if (room) {
      // New reservation from room card
      setFormData(prev => ({
        ...prev,
        roomId: room.id || ''
      }));
      setPricePerNight(room.price || 0);
    }
    
    fetchAvailableRooms();
  }, [room, reservation]);

  useEffect(() => {
    // Update price when room selection changes
    const selectedRoom = rooms.find(r => r.id == formData.roomId) || room;
    if (selectedRoom && selectedRoom.price) {
      setPricePerNight(selectedRoom.price);
    }
  }, [formData.roomId, room, rooms]);

  useEffect(() => {
    // Calculate nights and total amount when dates or price change
    if (formData.checkInDate && formData.checkOutDate && pricePerNight > 0) {
      const checkIn = new Date(formData.checkInDate);
      const checkOut = new Date(formData.checkOutDate);
      const timeDiff = checkOut.getTime() - checkIn.getTime();
      const calculatedNights = Math.ceil(timeDiff / (1000 * 3600 * 24));
      
      if (calculatedNights > 0) {
        setNights(calculatedNights);
        const total = calculatedNights * pricePerNight;
        setFormData(prev => ({
          ...prev,
          totalAmount: total
        }));
      } else {
        setNights(0);
        setFormData(prev => ({ ...prev, totalAmount: 0 }));
      }
    } else {
      setNights(0);
      setFormData(prev => ({ ...prev, totalAmount: 0 }));
    }
  }, [formData.checkInDate, formData.checkOutDate, pricePerNight]);

  const fetchAvailableRooms = async () => {
    try {
      const availableRooms = await roomAPI.getAvailableRooms();
      setRooms(availableRooms);
    } catch (error) {
      console.error('Error fetching rooms:', error);
      alert('Error loading available rooms');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Find the room object based on roomId
      const selectedRoom = rooms.find(r => r.id == formData.roomId) || room;
      
      if (!selectedRoom) {
        alert('Please select a valid room');
        setLoading(false);
        return;
      }

      // Prepare the data in the format expected by backend
      const reservationData = {
        customerName: formData.customerName,
        customerEmail: formData.customerEmail,
        customerPhone: formData.customerPhone,
        checkInDate: formData.checkInDate,
        checkOutDate: formData.checkOutDate,
        room: selectedRoom,
        roomId: parseInt(formData.roomId),
        totalAmount: formData.totalAmount,
        status: 'CONFIRMED'
      };

      console.log('Sending reservation data:', reservationData);

      let response;
      if (reservation) {
        response = await reservationAPI.updateReservation(reservation.id, reservationData);
      } else {
        response = await reservationAPI.createReservation(reservationData);
      }
      
      alert(reservation ? 'Reservation updated successfully!' : 'Reservation created successfully!');
      onSuccess();
    } catch (error) {
      console.error('Full error:', error);
      alert('Error saving reservation: ' + (error.message || 'Please try again'));
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const today = new Date().toISOString().split('T')[0];

  // Get the selected room details for display
  const selectedRoom = rooms.find(r => r.id == formData.roomId) || room;

  return (
    <div className="reservation-form">
      <h2>
        {reservation ? 'Edit Reservation' : 
         room ? `Book Room ${room.roomNumber}` : 'Create New Reservation'}
      </h2>
      
      {selectedRoom && (
        <div className="room-info">
          <p><strong>Room:</strong> {selectedRoom.roomNumber} - {selectedRoom.type}</p>
          <p><strong>Price:</strong> ${pricePerNight}/night</p>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label>Full Name *</label>
            <input
              type="text"
              name="customerName"
              value={formData.customerName}
              onChange={handleChange}
              required
              className="form-control"
              placeholder="Enter your full name"
            />
          </div>

          <div className="form-group">
            <label>Email *</label>
            <input
              type="email"
              name="customerEmail"
              value={formData.customerEmail}
              onChange={handleChange}
              required
              className="form-control"
              placeholder="Enter your email"
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Phone *</label>
            <input
              type="tel"
              name="customerPhone"
              value={formData.customerPhone}
              onChange={handleChange}
              required
              className="form-control"
              placeholder="Enter your phone number"
            />
          </div>

          {!room && (
            <div className="form-group">
              <label>Room *</label>
              <select
                name="roomId"
                value={formData.roomId}
                onChange={handleChange}
                required
                className="form-control"
              >
                <option value="">Select a room</option>
                {rooms.map(room => (
                  <option key={room.id} value={room.id}>
                    {room.roomNumber} - {room.type} (${room.price}/night)
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Check-in Date *</label>
            <input
              type="date"
              name="checkInDate"
              value={formData.checkInDate}
              onChange={handleChange}
              min={today}
              required
              className="form-control"
            />
          </div>

          <div className="form-group">
            <label>Check-out Date *</label>
            <input
              type="date"
              name="checkOutDate"
              value={formData.checkOutDate}
              onChange={handleChange}
              min={formData.checkInDate || today}
              required
              className="form-control"
            />
          </div>
        </div>

        {/* Price Breakdown Section */}
        {(nights > 0 && pricePerNight > 0) && (
          <div className="price-breakdown">
            <h4>Price Breakdown</h4>
            <div className="breakdown-row">
              <span>Price per night:</span>
              <span>${pricePerNight}</span>
            </div>
            <div className="breakdown-row">
              <span>Number of nights:</span>
              <span>{nights}</span>
            </div>
            <div className="breakdown-row total">
              <span><strong>Total Amount:</strong></span>
              <span><strong>${formData.totalAmount}</strong></span>
            </div>
          </div>
        )}

        <div className="form-actions">
          <button
            type="button"
            onClick={onCancel}
            className="btn btn-secondary"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading || nights <= 0}
            className="btn btn-primary"
          >
            {loading ? 'Saving...' : 
             reservation ? 'Update Reservation' : 'Confirm Reservation'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ReservationForm;