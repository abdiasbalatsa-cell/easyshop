import { SHOP_NAME } from '../config'
import { useCart } from '../context/cartContext'

export default function Navbar({ current, onNavigate }) {
  const { count } = useCart()

  const linkClass = (name) => {
    const isActive =
      current === name || (name === 'products' && current === 'product')
    return isActive ? 'nav-link nav-link-active' : 'nav-link'
  }

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <button
          type="button"
          className="brand"
          onClick={() => onNavigate('home')}
        >
          <span className="brand-mark">E</span>
          {SHOP_NAME}
        </button>

        <nav className="nav-links" aria-label="Navigation principale">
          <button
            type="button"
            className={linkClass('home')}
            onClick={() => onNavigate('home')}
          >
            Accueil
          </button>
          <button
            type="button"
            className={linkClass('products')}
            onClick={() => onNavigate('products')}
          >
            Produits
          </button>
          <button
            type="button"
            className={linkClass('cart')}
            onClick={() => onNavigate('cart')}
          >
            Panier
            {count > 0 && <span className="cart-badge">{count}</span>}
          </button>
        </nav>
      </div>
    </header>
  )
}
