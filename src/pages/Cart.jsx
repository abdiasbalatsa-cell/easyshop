import { Link } from 'react-router-dom'
import { useCart } from '../hooks/useCart'
import CartItem from '../components/cart/CartItem'
import CartSummary from '../components/cart/CartSummary'

export default function Cart() {
  const { items } = useCart()
  if (!items.length) return <><h1>Your cart</h1><p>Your cart is empty. <Link to="/products">Browse products</Link></p></>
  return (
    <>
      <h1>Your cart</h1>
      {items.map((i) => <CartItem key={i.id} item={i} />)}
      <CartSummary />
    </>
  )
}
