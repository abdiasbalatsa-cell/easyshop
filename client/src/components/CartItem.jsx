import { useCart } from '../context/cartContext'
import { formatPrice } from '../utils/formatPrice'

export default function CartItem({ item }) {
  const { setQty, removeFromCart } = useCart()

  return (
    <div className="cart-item">
      <div className="cart-item-media" aria-hidden="true">
        {item.emoji}
      </div>

      <div className="cart-item-info">
        <h3>{item.name}</h3>
        <span className="muted">{formatPrice(item.price)} l’unité</span>
      </div>

      <div className="qty-control">
        <button
          type="button"
          className="qty-btn"
          onClick={() => setQty(item.id, item.qty - 1)}
          aria-label={`Diminuer la quantité de ${item.name}`}
        >
          −
        </button>
        <input
          type="number"
          min="1"
          value={item.qty}
          aria-label={`Quantité de ${item.name}`}
          onChange={(event) => setQty(item.id, event.target.value)}
        />
        <button
          type="button"
          className="qty-btn"
          onClick={() => setQty(item.id, item.qty + 1)}
          aria-label={`Augmenter la quantité de ${item.name}`}
        >
          +
        </button>
      </div>

      <div className="cart-item-total">
        {formatPrice(item.price * item.qty)}
      </div>

      <button
        type="button"
        className="remove-btn"
        onClick={() => removeFromCart(item.id)}
        aria-label={`Retirer ${item.name}`}
      >
        Retirer
      </button>
    </div>
  )
}
