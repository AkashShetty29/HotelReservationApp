import React, { useState } from 'react';
import ReservationForm from './ReservationForm';
import './RoomCard.css';

const RoomCard = ({ room }) => {
  const [showBookingModal, setShowBookingModal] = useState(false);

  const handleBookNow = () => {
    if (!room.available) {
      alert('This room is not available for booking.');
      return;
    }
    setShowBookingModal(true);
  };

  const handleBookingSuccess = () => {
    setShowBookingModal(false);
    alert('Reservation created successfully!');
    // Refresh the page to update room availability
    window.location.reload();
  };

  const handleBookingCancel = () => {
    setShowBookingModal(false);
  };

  return (
    <>
      <div className={`room-card ${!room.available ? 'unavailable' : ''}`}>
        <div className="room-image">
          <img 
            src={room.image || `https://via.placeholder.com/300x200/4A90E2/FFFFFF?text=Room+${room.roomNumber}`} 
            alt={`Room ${room.roomNumber}`}
            onError={(e) => {
              e.target.src = `https://via.placeholder.com/300x200/4A90E2/FFFFFF?text=Room+${room.roomNumber}`;
            }}
          />
          <div className="room-status">
            <span className={`status-badge ${room.available ? 'available' : 'booked'}`}>
              {room.available ? 'Available' : 'Booked'}
            </span>
          </div>
        </div>
        
        <div className="room-content">
          <h3 className="room-title">Room {room.roomNumber}</h3>
          <p className="room-type">{room.type}</p>
          <p className="room-description">
            {room.description || 'Comfortable and well-appointed room for your stay.'}
          </p>
          
          <div className="room-features">
            <span className="feature">WiFi</span>
            <span className="feature">TV</span>
            <span className="feature">AC</span>
            {room.amenities && room.amenities.map((amenity, index) => (
              <span key={index} className="feature">{amenity}</span>
            ))}
          </div>
          
          <div className="room-footer">
            <div className="room-price">
              <span className="price">${room.price || '0'}</span>
              <span className="period">/night</span>
            </div>
            <button 
              onClick={handleBookNow}
              disabled={!room.available}
              className="book-btn"
            >
              {room.available ? 'Book Now' : 'Not Available'}
            </button>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      {showBookingModal && (
        <div className="modal-overlay">
          <div className="modal">
            <ReservationForm
              room={room}
              onSuccess={handleBookingSuccess}
              onCancel={handleBookingCancel}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default RoomCard;