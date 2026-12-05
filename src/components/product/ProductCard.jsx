import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { addToCart } from '../../store/cartSlice'
import { formatPrice } from '../../utils/formatPrice'
import Button from '../common/Button'

export default function ProductCard({ product }) {
  const dispatch = useDispatch()
  return (
    <article className="card">
      <Link to={`/products/${product.id}`}><strong>{product.name}</strong></Link>
      <span className="muted">{product.category}</span>
      <span className="price">{formatPrice(product.price)}</span>
      <Button onClick={() => dispatch(addToCart(product))}>Add to cart</Button>
    </article>
  )
}
