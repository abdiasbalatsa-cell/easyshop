import { useDispatch } from 'react-redux'
import { removeFromCart, setQty } from '../../store/cartSlice'
import { formatPrice } from '../../utils/formatPrice'
import Button from '../common/Button'

export default function CartItem({ item }) {
  const dispatch = useDispatch()
  return (
    <div className="row">
      <span>{item.name}</span>
      <input type="number" min="1" value={item.qty} style={{ width: 70 }} aria-label={`Quantity for ${item.name}`}
        onChange={(e) => dispatch(setQty({ id: item.id, qty: Number(e.target.value) }))} />
      <span className="price">{formatPrice(item.price * item.qty)}</span>
      <Button variant="secondary" onClick={() => dispatch(removeFromCart(item.id))}>Remove</Button>
    </div>
  )
}
