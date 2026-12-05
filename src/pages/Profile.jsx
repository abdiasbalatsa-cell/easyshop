import { useDispatch } from 'react-redux'
import { useAuth } from '../hooks/useAuth'
import { logout } from '../store/authSlice'
import Button from '../components/common/Button'

export default function Profile() {
  const { user } = useAuth()
  const dispatch = useDispatch()
  return (
    <>
      <h1>Profile</h1>
      <p>{user.name} ({user.email})</p>
      <Button variant="secondary" onClick={() => dispatch(logout())}>Log out</Button>
    </>
  )
}
