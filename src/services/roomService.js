import api from './api';
import { API_ENDPOINTS } from './apiConfig';

class RoomService {
  async getRooms(filters = {}) {
    try {
      const response = await api.get(API_ENDPOINTS.ROOMS, { params: filters });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async getRoomById(roomId) {
    try {
      const response = await api.get(API_ENDPOINTS.ROOM_DETAIL(roomId));
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async createRoom(roomData) {
    try {
      const response = await api.post(API_ENDPOINTS.ROOMS, roomData);
      return response.data;
    } catch (error) {
      throw error;
    }
  }
}

export default new RoomService();
