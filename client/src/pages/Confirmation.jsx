import { formatPrice } from '../utils/formatPrice'

export default function Confirmation({ order, onNavigate }) {
  if (!order) {
    return (
      <section className="section">
        <div className="container">
          <div className="empty-state">
            <h1>Aucune commande à afficher</h1>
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

  const { customer, items, total, message, link } = order

  return (
    <section className="section">
      <div className="container confirmation">
        <div className="confirmation-icon" aria-hidden="true">
          ✓
        </div>
        <h1>Commande prête à être envoyée</h1>
        <p className="muted">
          Merci {customer.name}. WhatsApp devrait s’être ouvert avec votre
          commande. Si ce n’est pas le cas, utilisez le bouton ci-dessous.
        </p>

        <div className="confirmation-card">
          <h2>Récapitulatif</h2>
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

          <div className="confirmation-customer">
            <p>
              <strong>Adresse :</strong> {customer.address}
            </p>
            <p>
              <strong>Téléphone :</strong> {customer.phone}
            </p>
          </div>

          <details className="message-preview">
            <summary>Voir le message WhatsApp</summary>
            <pre>{message}</pre>
          </details>
        </div>

        <div className="confirmation-actions">
          <a
            className="btn btn-wa btn-lg"
            href={link}
            target="_blank"
            rel="noreferrer"
          >
            Ouvrir WhatsApp
          </a>
          <button
            type="button"
            className="btn btn-ghost btn-lg"
            onClick={() => onNavigate('products')}
          >
            Continuer mes achats
          </button>
        </div>
      </div>
    </section>
  )
}
