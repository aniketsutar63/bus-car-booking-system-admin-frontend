import api from './axios'

export const registerAdmin = (payload) => api.post('/auth/admin/register', payload)
export const loginAdmin = (payload) => api.post('/auth/admin/login', payload)
