import api from './api'

export const syncCart = (items) => api.put('/cart', { items }).then((r) => r.data)
