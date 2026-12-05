import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useCart } from '../hooks/useCart'
import { clearCart } from '../store/cartSlice'
import { createOrder } from '../services/orderService'
import AddressForm from '../components/checkout/AddressForm'
import PaymentForm from '../components/checkout/PaymentForm'
import OrderSummary from '../components/checkout/OrderSummary'
import Button from '../components/common/Button'

export default function Checkout() {
  const dispatch = useDispatch()
  const { items, total } = useCart()
  const [address, setAddress] = useState({ name: '', address: '', city: '' })
  const [message, setMessage] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    try {
      await createOrder({ items, total, address })
      dispatch(clearCart())
      setMessage('Order placed. Thank you!')
    } catch {
      setMessage('Could not place the order. Check your connection and try again.')
    }
  }
  if (!items.length) return <p>{message || 'Your cart is empty.'}</p>
  return (
    <>
      <h1>Checkout</h1>
      <OrderSummary />
      <form onSubmit={submit}>
        <AddressForm value={address} onChange={setAddress} />
        <PaymentForm />
        <Button type="submit">Place order</Button>
        {message && <p className="error">{message}</p>}
      </form>
    </>
  )
}
