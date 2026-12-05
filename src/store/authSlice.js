import { createSlice } from '@reduxjs/toolkit'

const slice = createSlice({
  name: 'auth',
  initialState: { user: null, token: null },
  reducers: {
    setCredentials(state, { payload }) {
      state.user = payload.user
      state.token = payload.token
      localStorage.setItem('token', payload.token)
    },
    logout(state) {
      state.user = null
      state.token = null
      localStorage.removeItem('token')
    }
  }
})
export const { setCredentials, logout } = slice.actions
export default slice.reducer
