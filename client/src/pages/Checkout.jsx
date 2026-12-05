import { useState } from 'react'
import { useCart } from '../context/cartContext'
import { WHATSAPP_NUMBER } from '../config'
import { formatPrice } from '../utils/formatPrice'
import { buildOrderMessage, buildWhatsAppLink } from '../utils/whatsapp'

const EMPTY_FORM = { name: '', address: '', phone: '' }

export default function Checkout({ onNavigate, onSubmitted }) {
  const { items, total, clearCart } = useCart()
  const [form, setForm] = useState(EMPTY_FORM)
  const [error, setError] = useState('')

  const updateField = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }))
  }

  if (items.length === 0) {
    return (
      <section className="section">
        <div className="container">
          <div className="empty-state">
            <h1>Votre panier est vide</h1>
            <p className="muted">
              Ajoutez des produits avant de passer commande.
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

  const handleSubmit = (event) => {
    event.preventDefault()

    const customer = {
      name: form.name.trim(),
      address: form.address.trim(),
      phone: form.phone.trim()
    }

    if (!customer.name || !customer.address || !customer.phone) {
      setError('Merci de renseigner votre nom, votre adresse et votre téléphone.')
      return
    }

    const message = buildOrderMessage(customer, items, total)
    const link = buildWhatsAppLink(WHATSAPP_NUMBER, message)

    onSubmitted({ customer, items, total, message, link })
    clearCart()
    window.open(link, '_blank', 'noopener,noreferrer')
  }

  return (
    <section className="section">
      <div className="container">
        <button
          type="button"
          className="back-link"
          onClick={() => onNavigate('cart')}
        >
          ← Retour au panier
        </button>

        <div className="checkout-layout">
          <form className="checkout-form" onSubmit={handleSubmit}>
            <h1>Finaliser la commande</h1>
            <p className="muted">
              Renseignez vos coordonnées. Votre commande sera préparée dans un
              message WhatsApp que vous pourrez envoyer à EasyShop.
            </p>

            <label className="field">
              <span>Nom complet</span>
              <input
                type="text"
                value={form.name}
                onChange={updateField('name')}
                placeholder="Ex. Melvine Kengne"
                autoComplete="name"
                required
              />
            </label>

            <label className="field">
              <span>Adresse de livraison</span>
              <input
                type="text"
                value={form.address}
                onChange={updateField('address')}
                placeholder="Quartier, ville"
                autoComplete="street-address"
                required
              />
            </label>

            <label className="field">
              <span>Téléphone</span>
              <input
                type="tel"
                value={form.phone}
                onChange={updateField('phone')}
                placeholder="6XX XX XX XX"
                autoComplete="tel"
                pattern="[0-9+\s]{6,}"
                required
              />
            </label>

            {error && <p className="form-error">{error}</p>}

            <button type="submit" className="btn btn-wa btn-block btn-lg">
              Envoyer la commande sur WhatsApp
            </button>
            <p className="form-hint">
              WhatsApp s’ouvrira avec votre commande pré-remplie. Il vous
              suffira d’appuyer sur « Envoyer ».
            </p>
          </form>

          <aside className="checkout-summary">
            <h2>Votre commande</h2>
            <ul className="summary-list">
              {items.map((item) => (
                <li key={item.id}>
                  <span>
                    {item.name} × {item.qty}
                  </span>
                  <span>{formatPrice(item.price * item.qty)}</span>
                </li>
              ))}
            </ul>
            <div className="summary-row summary-total">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
