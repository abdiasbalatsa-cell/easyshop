import { configureStore } from '@reduxjs/toolkit'
import authReducer from './authSlice'
import cartReducer from './cartSlice'
import productReducer from './productSlice'

export default configureStore({
  reducer: { auth: authReducer, cart: cartReducer, products: productReducer }
})
