// services/api.js
const API_BASE_URL = 'http://localhost:8080/api';

// Helper function to handle API responses
const handleResponse = async (response) => {
  if (!response.ok) {
    // Try to get error message from response
    const text = await response.text();
    let errorMessage = text;
    
    try {
      // If it's JSON, parse it
      const errorData = JSON.parse(text);
      errorMessage = errorData.message || errorData.error || text;
    } catch {
      // If it's not JSON, use the text as is
      errorMessage = text || `HTTP error! status: ${response.status}`;
    }
    
    throw new Error(errorMessage);
  }
  
  // For successful responses, try to parse as JSON
  try {
    return await response.json();
  } catch {
    // If no JSON content, return empty object
    return {};
  }
};

// Room APIs
export const roomAPI = {
  getAllRooms: () => 
    fetch(`${API_BASE_URL}/rooms`).then(handleResponse),
  
  getAvailableRooms: () => 
    fetch(`${API_BASE_URL}/rooms/available`).then(handleResponse),
  
  getRoomById: (id) => 
    fetch(`${API_BASE_URL}/rooms/${id}`).then(handleResponse),
  
  createRoom: (roomData) => 
    fetch(`${API_BASE_URL}/rooms/createRoom`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(roomData)
    }).then(handleResponse),
  
  updateRoom: (id, roomData) => 
    fetch(`${API_BASE_URL}/rooms/update/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(roomData)
    }).then(handleResponse),
  
  deleteRoom: (id) => 
    fetch(`${API_BASE_URL}/rooms/delete/${id}`, {
      method: 'DELETE'
    }).then(handleResponse),
  
  updateRoomAvailability: (id, availability) => 
    fetch(`${API_BASE_URL}/rooms/${id}/availability`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(availability)
    }).then(handleResponse)
};

// Reservation APIs
export const reservationAPI = {
  getAllReservations: () => 
    fetch(`${API_BASE_URL}/reservation`).then(handleResponse),
  
  getReservationsByStatus: (status) => 
    fetch(`${API_BASE_URL}/reservation/status/${status}`).then(handleResponse),
  
  getReservationById: (id) => 
    fetch(`${API_BASE_URL}/reservation/${id}`).then(handleResponse),
  
  getReservationsByCustomerEmail: (email) => 
    fetch(`${API_BASE_URL}/reservation/customer/${email}`).then(handleResponse),
  
  createReservation: (reservationData) => 
    fetch(`${API_BASE_URL}/reservation`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(reservationData)
    }).then(handleResponse),
  
  cancelReservation: (id) => 
    fetch(`${API_BASE_URL}/reservation/${id}/cancel`, {
      method: 'POST'
    }).then(handleResponse),
  
  updateReservation: (id, reservationData) => 
    fetch(`${API_BASE_URL}/reservation/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(reservationData)
    }).then(handleResponse),
  
  deleteReservation: (id) => 
    fetch(`${API_BASE_URL}/reservation/${id}`, {
      method: 'DELETE'
    }).then(handleResponse)
};

// Report APIs
export const reportAPI = {
  generateBookingReport: (fromDate, toDate) => {
    let url = `${API_BASE_URL}/reports/booking`;
    const params = new URLSearchParams();
    if (fromDate) params.append('fromDate', fromDate);
    if (toDate) params.append('toDate', toDate);
    if (params.toString()) url += `?${params.toString()}`;
    
    return fetch(url).then(res => res.json());
  },
  
  generateOverallReport: () => 
    fetch(`${API_BASE_URL}/reports/overall`).then(res => res.json()),
  
  getTotalRevenue: (fromDate, toDate) => {
    let url = `${API_BASE_URL}/reports/revenue`;
    const params = new URLSearchParams();
    if (fromDate) params.append('fromDate', fromDate);
    if (toDate) params.append('toDate', toDate);
    if (params.toString()) url += `?${params.toString()}`;
    
    return fetch(url).then(res => res.json());
  }
};

// Auth APIs (placeholder - implement as needed)
export const authAPI = {
  login: (credentials) => 
    Promise.resolve({ token: 'mock-token', user: { name: 'Admin' } }),
  
  logout: () => 
    Promise.resolve()
};