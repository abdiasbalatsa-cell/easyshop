import { PRODUCTS } from '../data/products'
import ProductCard from '../components/ProductCard'
import { formatPrice } from '../utils/formatPrice'

export default function Home({ onNavigate, onAdd, onView }) {
  const featured = PRODUCTS.slice(0, 4)
  const cheapest = PRODUCTS.reduce(
    (min, product) => (product.price < min.price ? product : min),
    PRODUCTS[0]
  )

  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <span className="eyebrow">Boutique en ligne</span>
            <h1>Commandez vos produits préférés en quelques clics.</h1>
            <p>
              Choisissez vos articles, remplissez vos coordonnées et envoyez
              votre commande directement sur WhatsApp. Simple, rapide et sans
              compte à créer.
            </p>
            <div className="hero-actions">
              <button
                type="button"
                className="btn btn-primary btn-lg"
                onClick={() => onNavigate('products')}
              >
                Voir le catalogue
              </button>
              <button
                type="button"
                className="btn btn-ghost btn-lg"
                onClick={() => onNavigate('cart')}
              >
                Mon panier
              </button>
            </div>
            <p className="hero-note">
              À partir de {formatPrice(cheapest.price)} — livraison à Douala et
              environs.
            </p>
          </div>

          <div className="hero-art" aria-hidden="true">
            <div className="hero-card">
              <span className="hero-card-emoji">🛍️</span>
              <strong>Commande WhatsApp</strong>
              <span className="muted">Envoi en un seul message</span>
            </div>
            <div className="hero-card hero-card-alt">
              <span className="hero-card-emoji">🚚</span>
              <strong>Livraison rapide</strong>
              <span className="muted">Paiement à la livraison</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <h2>Produits populaires</h2>
              <p className="muted">
                Une sélection d’articles disponibles immédiatement.
              </p>
            </div>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => onNavigate('products')}
            >
              Tout voir
            </button>
          </div>

          <div className="product-grid">
            {featured.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAdd={onAdd}
                onView={onView}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="steps">
        <div className="container">
          <h2>Comment ça marche</h2>
          <ol className="steps-list">
            <li>
              <span className="step-number">1</span>
              <strong>Choisissez</strong>
              <p className="muted">Ajoutez vos produits au panier.</p>
            </li>
            <li>
              <span className="step-number">2</span>
              <strong>Vérifiez</strong>
              <p className="muted">Ajustez les quantités et le total.</p>
            </li>
            <li>
              <span className="step-number">3</span>
              <strong>Renseignez</strong>
              <p className="muted">Entrez votre nom, adresse et téléphone.</p>
            </li>
            <li>
              <span className="step-number">4</span>
              <strong>Envoyez</strong>
              <p className="muted">Validez la commande sur WhatsApp.</p>
            </li>
          </ol>
        </div>
      </section>
    </>
  )
}
