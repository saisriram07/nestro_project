// src/services/tenantService.js
import api from './api';

export const tenantService = {
  getAllTenants: async (params = {}) => {
    const response = await api.get('tenants/', { params });
    return response.data.results || response.data;
  },

  getTenantDetails: async (id) => {
    const response = await api.get(`tenants/${id}/`);
    return response.data;
  },

  createTenant: async (tenantData) => {
    const response = await api.post('tenants/', tenantData);
    return response.data;
  },

  updateTenant: async (id, tenantData) => {
    const response = await api.put(`tenants/${id}/`, tenantData);
    return response.data;
  },

  deleteTenant: async (id) => {
    const response = await api.delete(`tenants/${id}/`);
    return response.data;
  },

  patchTenant: async (id, data) => {
    const response = await api.patch(`tenants/${id}/`, data);
    return response.data;
  },

  deactivateTenant: async (id) => {
    const response = await api.post(`tenants/${id}/deactivate/`);
    return response.data;
  }
};
