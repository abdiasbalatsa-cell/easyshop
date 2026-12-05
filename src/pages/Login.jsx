import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate, Link } from 'react-router-dom'
import { login } from '../services/authService'
import { setCredentials } from '../store/authSlice'
import Button from '../components/common/Button'

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const submit = async (e) => {
    e.preventDefault()
    try { dispatch(setCredentials(await login(form))); navigate('/') }
    catch { setError('Wrong email or password.') }
  }
  return (
    <>
      <h1>Log in</h1>
      <form onSubmit={submit}>
        <input type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
        <input type="password" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
        <Button type="submit">Log in</Button>
        {error && <p className="error">{error}</p>}
        <p>No account? <Link to="/register">Create one</Link></p>
      </form>
    </>
  )
}
