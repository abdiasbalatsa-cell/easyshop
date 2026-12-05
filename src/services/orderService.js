import api from './api'

export const createOrder = (order) => api.post('/orders', order).then((r) => r.data)
export const getOrders = () => api.get('/orders').then((r) => r.data)
