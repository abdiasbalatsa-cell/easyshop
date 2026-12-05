import { useCart } from '../../hooks/useCart'
import { formatPrice } from '../../utils/formatPrice'

export default function OrderSummary() {
  const { items, total } = useCart()
  return (
    <div>
      {items.map((i) => <div className="row" key={i.id}><span>{i.name} × {i.qty}</span><span>{formatPrice(i.price * i.qty)}</span></div>)}
      <p className="price">Total: {formatPrice(total)}</p>
    </div>
  )
}
