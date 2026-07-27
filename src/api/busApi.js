import api from './axios'

export const searchBuses = (payload) => api.post('/buses/search', payload)
export const getAllBuses = () => api.get('/buses')
export const getBus = (busId) => api.get(`/buses/${busId}`)
export const addBus = (payload) => api.post('/buses', payload)
export const updateBus = (busId, payload) => api.put(`/buses/${busId}`, payload)
export const deleteBus = (busId) => api.delete(`/buses/${busId}`)
export const updateSeatAvailability = (busId, availableSeats) =>
  api.patch(`/buses/${busId}/seats`, null, { params: { availableSeats } })
