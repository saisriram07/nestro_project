// src/services/pgService.js
import api from './api';

export const pgService = {
  // PG Properties
  getAllPGs: async () => {
    const response = await api.get('pg/');
    return response.data.results || response.data;
  },

  getPGDetails: async (id) => {
    const response = await api.get(`pg/${id}/`);
    return response.data;
  },

  createPG: async (pgData) => {
    const response = await api.post('pg/', pgData);
    return response.data;
  },

  updatePG: async (id, pgData) => {
    const response = await api.put(`pg/${id}/`, pgData);
    return response.data;
  },

  deletePG: async (id) => {
    const response = await api.delete(`pg/${id}/`);
    return response.data;
  },

  // Buildings
  getBuildings: async (pgId = null) => {
    const url = pgId ? `buildings/?pg_id=${pgId}` : 'buildings/';
    const response = await api.get(url);
    return response.data.results || response.data;
  },

  getBuildingDetails: async (id) => {
    const response = await api.get(`buildings/${id}/`);
    return response.data;
  },

  createBuilding: async (buildingData) => {
    const response = await api.post('buildings/', buildingData);
    return response.data;
  },

  updateBuilding: async (id, buildingData) => {
    const response = await api.put(`buildings/${id}/`, buildingData);
    return response.data;
  },

  deleteBuilding: async (id) => {
    const response = await api.delete(`buildings/${id}/`);
    return response.data;
  },

  // Floors
  getFloors: async (buildingId = null) => {
    const url = buildingId ? `floors/?building_id=${buildingId}` : 'floors/';
    const response = await api.get(url);
    return response.data.results || response.data;
  },

  createFloor: async (floorData) => {
    const response = await api.post('floors/', floorData);
    return response.data;
  },

  updateFloor: async (id, floorData) => {
    const response = await api.put(`floors/${id}/`, floorData);
    return response.data;
  },

  deleteFloor: async (id) => {
    const response = await api.delete(`floors/${id}/`);
    return response.data;
  },

  // Rooms
  getRooms: async (floorId = null) => {
    const url = floorId ? `rooms/?floor_id=${floorId}` : 'rooms/';
    const response = await api.get(url);
    return response.data.results || response.data;
  },

  createRoom: async (roomData) => {
    const response = await api.post('rooms/', roomData);
    return response.data;
  },

  updateRoom: async (id, roomData) => {
    const response = await api.put(`rooms/${id}/`, roomData);
    return response.data;
  },

  deleteRoom: async (id) => {
    const response = await api.delete(`rooms/${id}/`);
    return response.data;
  },

  // Beds
  getBeds: async (roomId = null) => {
    const url = roomId ? `beds/?room_id=${roomId}` : 'beds/';
    const response = await api.get(url);
    return response.data.results || response.data;
  },

  updateBed: async (id, bedData) => {
    const response = await api.put(`beds/${id}/`, bedData);
    return response.data;
  },
  
  createBed: async (bedData) => {
    const response = await api.post('beds/', bedData);
    return response.data;
  },

  deleteBed: async (id) => {
    const response = await api.delete(`beds/${id}/`);
    return response.data;
  }
};
