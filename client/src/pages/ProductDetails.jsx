import { useState } from 'react'
import { formatPrice } from '../utils/formatPrice'

export default function ProductDetails({ product, onAdd, onBack }) {
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    onAdd(product)
    setAdded(true)
    window.setTimeout(() => setAdded(false), 2000)
  }

  return (
    <section className="section">
      <div className="container">
        <button type="button" className="back-link" onClick={onBack}>
          ← Retour au catalogue
        </button>

        <div className="details">
          <div className="details-media" aria-hidden="true">
            <span>{product.emoji}</span>
          </div>

          <div className="details-info">
            <span className="product-category">{product.category}</span>
            <h1>{product.name}</h1>
            <p className="details-description">{product.description}</p>
            <p className="details-price">{formatPrice(product.price)}</p>

            <ul className="details-perks">
              <li>Disponible en stock</li>
              <li>Paiement à la livraison</li>
              <li>Commande confirmée via WhatsApp</li>
            </ul>

            <div className="details-actions">
              <button
                type="button"
                className="btn btn-primary btn-lg"
                onClick={handleAdd}
              >
                {added ? 'Ajouté au panier ✓' : 'Ajouter au panier'}
              </button>
              <button
                type="button"
                className="btn btn-ghost btn-lg"
                onClick={onBack}
              >
                Continuer mes achats
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
