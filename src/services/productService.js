import api from './api'
import { SAMPLE_PRODUCTS } from '../utils/constants'

// Falls back to sample data when the backend is not reachable yet.
export async function getProducts() {
  try { return (await api.get('/products')).data } catch { return SAMPLE_PRODUCTS }
}
export async function getProduct(id) {
  try { return (await api.get(`/products/${id}`)).data } catch { return SAMPLE_PRODUCTS.find((p) => p.id === Number(id)) }
}
