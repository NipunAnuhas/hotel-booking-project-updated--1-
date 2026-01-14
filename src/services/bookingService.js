import api from './api';
import { API_ENDPOINTS } from './apiConfig';

class BookingService {
  async createBooking(bookingData) {
    try {
      const response = await api.post(API_ENDPOINTS.BOOKINGS, bookingData);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async getBookings() {
    try {
      const response = await api.get(API_ENDPOINTS.BOOKINGS);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async getBookingById(bookingId) {
    try {
      const response = await api.get(API_ENDPOINTS.BOOKING_DETAIL(bookingId));
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async updateBooking(bookingId, updateData) {
    try {
      const response = await api.put(API_ENDPOINTS.BOOKING_DETAIL(bookingId), updateData);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async cancelBooking(bookingId) {
    try {
      const response = await api.delete(API_ENDPOINTS.BOOKING_DETAIL(bookingId));
      return response.data;
    } catch (error) {
      throw error;
    }
  }
}

export default new BookingService();
