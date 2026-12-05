import { Link } from 'react-router-dom'
import { useCart } from '../../hooks/useCart'
import { formatPrice } from '../../utils/formatPrice'

export default function CartSummary() {
  const { total } = useCart()
  return (
    <div className="row">
      <strong>Total: {formatPrice(total)}</strong>
      <Link to="/checkout" className="btn">Go to checkout</Link>
    </div>
  )
}
