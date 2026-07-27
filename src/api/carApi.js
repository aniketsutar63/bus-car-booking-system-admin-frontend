import api from './axios'

export const searchCars = (pickupLocation, dropLocation, travelDate) =>
  api.get('/cars/search', { params: { pickupLocation, dropLocation, travelDate: travelDate || undefined } })
export const getAllCars = () => api.get('/cars')
export const getCar = (carId) => api.get(`/cars/${carId}`)
export const addCar = (payload) => api.post('/cars', payload)
export const updateCar = (carId, payload) => api.put(`/cars/${carId}`, payload)
export const deleteCar = (carId) => api.delete(`/cars/${carId}`)
