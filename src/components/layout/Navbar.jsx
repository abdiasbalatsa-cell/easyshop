import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'

export default function Navbar() {
  const count = useSelector((s) => s.cart.items.reduce((n, i) => n + i.qty, 0))
  const user = useSelector((s) => s.auth.user)
  return (
    <header className="nav">
      <nav className="nav-inner">
        <Link to="/" className="brand">ShopHub</Link>
        <Link to="/products">Products</Link>
        <Link to="/cart">Cart ({count})</Link>
        {user ? <Link to="/profile">{user.name}</Link> : <Link to="/login">Log in</Link>}
      </nav>
    </header>
  )
}
