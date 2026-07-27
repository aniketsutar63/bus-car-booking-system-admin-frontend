import api from './axios'

export const getTodaysPassengers = () => api.get('/admin/passengers/today')
export const getUpcomingPassengers = () => api.get('/admin/passengers/upcoming')
export const getCompletedTrips = () => api.get('/admin/passengers/completed')
export const searchByDate = (date) => api.get('/admin/passengers/search/date', { params: { date } })
export const searchByBookingNumber = (bookingNumber) =>
  api.get('/admin/passengers/search/booking-number', { params: { bookingNumber } })
