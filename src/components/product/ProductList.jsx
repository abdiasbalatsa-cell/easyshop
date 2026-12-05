import ProductCard from './ProductCard'

export default function ProductList({ products }) {
  if (!products.length) return <p className="muted">No products found.</p>
  return <div className="grid">{products.map((p) => <ProductCard key={p.id} product={p} />)}</div>
}
