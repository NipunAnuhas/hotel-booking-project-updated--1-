export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export const API_ENDPOINTS = { 
  // Hotel endpoints
  HOTELS: '/api/hotels',
  HOTEL_DETAIL: (id) => `/api/hotels/${id}`,
  
  // Room endpoints
  ROOMS: '/api/rooms',
  ROOM_DETAIL: (id) => `/api/rooms/${id}`,
  
  // Booking endpoints
  BOOKINGS: '/api/bookings',
  BOOKING_DETAIL: (id) => `/api/bookings/${id}`,
};
