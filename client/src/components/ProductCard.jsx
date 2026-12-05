import { formatPrice } from '../utils/formatPrice'

export default function ProductCard({ product, onAdd, onView }) {
  return (
    <article className="product-card">
      <button
        type="button"
        className="product-media"
        onClick={() => onView(product.id)}
        aria-label={`Voir ${product.name}`}
      >
        <span aria-hidden="true">{product.emoji}</span>
      </button>

      <div className="product-body">
        <span className="product-category">{product.category}</span>
        <h3>{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <p className="product-price">{formatPrice(product.price)}</p>
      </div>

      <div className="product-actions">
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => onAdd(product)}
        >
          Ajouter au panier
        </button>
        <button
          type="button"
          className="btn btn-ghost"
          onClick={() => onView(product.id)}
        >
          Détails
        </button>
      </div>
    </article>
  )
}
