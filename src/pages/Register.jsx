import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { register } from '../services/authService'
import Button from '../components/common/Button'

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const submit = async (e) => {
    e.preventDefault()
    try { await register(form); navigate('/login') }
    catch { setError('Could not create the account. Try a different email.') }
  }
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })
  return (
    <>
      <h1>Create account</h1>
      <form onSubmit={submit}>
        <input placeholder="Name" value={form.name} onChange={set('name')} required />
        <input type="email" placeholder="Email" value={form.email} onChange={set('email')} required />
        <input type="password" placeholder="Password" value={form.password} onChange={set('password')} required minLength={6} />
        <Button type="submit">Create account</Button>
        {error && <p className="error">{error}</p>}
      </form>
    </>
  )
}
