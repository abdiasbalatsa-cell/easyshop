import { useMemo, useState } from 'react'
import { PRODUCTS } from '../data/products'
import { CATEGORIES } from '../config'
import ProductCard from '../components/ProductCard'

export default function Products({ onAdd, onView }) {
  const [category, setCategory] = useState('Tous')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const search = query.trim().toLowerCase()
    return PRODUCTS.filter((product) => {
      const matchCategory =
        category === 'Tous' || product.category === category
      const matchQuery =
        !search ||
        product.name.toLowerCase().includes(search) ||
        product.description.toLowerCase().includes(search)
      return matchCategory && matchQuery
    })
  }, [category, query])

  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <div>
            <h1>Catalogue</h1>
            <p className="muted">
              {filtered.length} produit{filtered.length > 1 ? 's' : ''}{' '}
              disponible{filtered.length > 1 ? 's' : ''}
            </p>
          </div>
          <input
            type="search"
            className="search-input"
            placeholder="Rechercher un produit…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Rechercher un produit"
          />
        </div>

        <div className="category-tabs" role="tablist" aria-label="Catégories">
          {CATEGORIES.map((item) => (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={category === item}
              className={
                category === item ? 'chip chip-active' : 'chip'
              }
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state">
            <p>Aucun produit ne correspond à votre recherche.</p>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => {
                setQuery('')
                setCategory('Tous')
              }}
            >
              Réinitialiser les filtres
            </button>
          </div>
        ) : (
          <div className="product-grid">
            {filtered.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAdd={onAdd}
                onView={onView}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
