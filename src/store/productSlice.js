import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { getProducts } from '../services/productService'

export const fetchProducts = createAsyncThunk('products/fetch', getProducts)

const slice = createSlice({
  name: 'products',
  initialState: { list: [], status: 'idle' },
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchProducts.pending, (s) => { s.status = 'loading' })
     .addCase(fetchProducts.fulfilled, (s, a) => { s.status = 'done'; s.list = a.payload })
     .addCase(fetchProducts.rejected, (s) => { s.status = 'error' })
  }
})
export default slice.reducer
