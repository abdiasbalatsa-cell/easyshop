import { useCart } from '../context/cartContext'
import CartItem from '../components/CartItem'
import { formatPrice } from '../utils/formatPrice'

export default function Cart({ onNavigate }) {
  const { items, total, count, clearCart } = useCart()

  if (items.length === 0) {
    return (
      <section className="section">
        <div className="container">
          <div className="empty-state">
            <span className="empty-emoji" aria-hidden="true">
              🛒
            </span>
            <h1>Votre panier est vide</h1>
            <p className="muted">
              Parcourez le catalogue et ajoutez vos produits préférés.
            </p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onNavigate('products')}
            >
              Voir le catalogue
            </button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <div>
            <h1>Votre panier</h1>
            <p className="muted">
              {count} article{count > 1 ? 's' : ''} dans votre panier
            </p>
          </div>
          <button type="button" className="btn btn-ghost" onClick={clearCart}>
            Vider le panier
          </button>
        </div>

        <div className="cart-layout">
          <div className="cart-list">
            {items.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>

          <aside className="cart-summary">
            <h2>Récapitulatif</h2>
            <div className="summary-row">
              <span>Sous-total</span>
              <span>{formatPrice(total)}</span>
            </div>
            <div className="summary-row">
              <span>Livraison</span>
              <span className="muted">À convenir</span>
            </div>
            <div className="summary-row summary-total">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
            <button
              type="button"
              className="btn btn-primary btn-block"
              onClick={() => onNavigate('checkout')}
            >
              Passer la commande
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-block"
              onClick={() => onNavigate('products')}
            >
              Continuer mes achats
            </button>
          </aside>
        </div>
      </div>
    </section>
  )
}
