import React, { useState, useEffect } from 'react';
import { reservationAPI } from '../services/api';
import ReservationForm from '../components/ReservationForm';
import './Reservations.css';

const Reservations = () => {
  const [reservations, setReservations] = useState([]);
  const [filteredReservations, setFilteredReservations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingReservation, setEditingReservation] = useState(null);
  const [filters, setFilters] = useState({
    status: '',
    customerEmail: ''
  });

  useEffect(() => {
    fetchReservations();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [reservations, filters]);

  const fetchReservations = async () => {
    setLoading(true);
    try {
      const data = await reservationAPI.getAllReservations();
      setReservations(data);
    } catch (error) {
      console.error('Error fetching reservations:', error);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = reservations;

    if (filters.status) {
      filtered = filtered.filter(res => res.status === filters.status);
    }

    if (filters.customerEmail) {
      filtered = filtered.filter(res => 
        res.customerEmail?.toLowerCase().includes(filters.customerEmail.toLowerCase())
      );
    }

    setFilteredReservations(filtered);
  };

  const handleFilterChange = (field, value) => {
    setFilters(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSearchByEmail = async () => {
    if (!filters.customerEmail) {
      fetchReservations();
      return;
    }

    setLoading(true);
    try {
      const data = await reservationAPI.getReservationsByCustomerEmail(filters.customerEmail);
      setFilteredReservations(data);
    } catch (error) {
      console.error('Error searching reservations:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelReservation = async (id) => {
    if (window.confirm('Are you sure you want to cancel this reservation?')) {
      try {
        await reservationAPI.cancelReservation(id);
        alert('Reservation cancelled successfully!');
        fetchReservations();
      } catch (error) {
        console.error('Error cancelling reservation:', error);
        alert('Error cancelling reservation');
      }
    }
  };

  const handleUpdateReservation = async (reservationData) => {
    try {
      await reservationAPI.updateReservation(editingReservation.id, reservationData);
      alert('Reservation updated successfully!');
      setEditingReservation(null);
      fetchReservations();
    } catch (error) {
      console.error('Error updating reservation:', error);
      alert('Error updating reservation');
    }
  };

  const handleDeleteReservation = async (id) => {
    if (window.confirm('Are you sure you want to delete this reservation?')) {
      try {
        await reservationAPI.deleteReservation(id);
        alert('Reservation deleted successfully!');
        fetchReservations();
      } catch (error) {
        console.error('Error deleting reservation:', error);
        alert('Error deleting reservation');
      }
    }
  };

  return (
    <div className="reservations-page">
      <div className="page-header">
        <h1>Reservation Management</h1>
        <button 
          onClick={() => setShowForm(true)}
          className="btn-primary"
        >
          Create New Reservation
        </button>
      </div>

      {/* Filters */}
      <div className="filters-section">
        <div className="filter-group">
          <label>Status:</label>
          <select 
            value={filters.status}
            onChange={(e) => handleFilterChange('status', e.target.value)}
          >
            <option value="">All</option>
            <option value="CONFIRMED">Confirmed</option>
            <option value="CANCELLED">Cancelled</option>
            <option value="COMPLETED">Completed</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Customer Email:</label>
          <input 
            type="text"
            placeholder="Search by email..."
            value={filters.customerEmail}
            onChange={(e) => handleFilterChange('customerEmail', e.target.value)}
          />
          <button onClick={handleSearchByEmail} className="btn-secondary">
            Search
          </button>
        </div>

        <button 
          onClick={fetchReservations}
          className="btn-secondary"
        >
          Refresh
        </button>
      </div>

      {/* Reservations List */}
      <div className="reservations-list">
        {loading ? (
          <p>Loading reservations...</p>
        ) : filteredReservations.length === 0 ? (
          <p>No reservations found.</p>
        ) : (
          <table className="reservations-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Customer Email</th>
                <th>Room ID</th>
                <th>Check-in</th>
                <th>Check-out</th>
                <th>Status</th>
                <th>Total Amount</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredReservations.map(reservation => (
                <tr key={reservation.id}>
                  <td>{reservation.id}</td>
                  <td>{reservation.customerEmail}</td>
                  <td>{reservation.roomId}</td>
                  <td>{reservation.checkInDate}</td>
                  <td>{reservation.checkOutDate}</td>
                  <td>
                    <span className={`status-badge status-${reservation.status.toLowerCase()}`}>
                      {reservation.status}
                    </span>
                  </td>
                  <td>${reservation.totalAmount}</td>
                  <td className="actions">
                    <button 
                      onClick={() => setEditingReservation(reservation)}
                      className="btn-edit"
                    >
                      Edit
                    </button>
                    <button 
                      onClick={() => handleCancelReservation(reservation.id)}
                      disabled={reservation.status === 'CANCELLED'}
                      className="btn-cancel"
                    >
                      Cancel
                    </button>
                    <button 
                      onClick={() => handleDeleteReservation(reservation.id)}
                      className="btn-delete"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Reservation Form Modal */}
      {showForm && (
        <div className="modal-overlay">
          <div className="modal">
            <ReservationForm 
              onSuccess={() => {
                setShowForm(false);
                fetchReservations();
              }}
              onCancel={() => setShowForm(false)}
            />
          </div>
        </div>
      )}

      {/* Edit Reservation Modal */}
      {editingReservation && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Edit Reservation</h3>
            <ReservationForm 
              reservation={editingReservation}
              onSuccess={() => {
                setEditingReservation(null);
                fetchReservations();
              }}
              onCancel={() => setEditingReservation(null)}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Reservations;