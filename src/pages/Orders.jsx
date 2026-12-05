import { useEffect, useState } from 'react'
import { getOrders } from '../services/orderService'
import { formatPrice } from '../utils/formatPrice'

export default function Orders() {
  const [orders, setOrders] = useState([])
  useEffect(() => { getOrders().then(setOrders).catch(() => setOrders([])) }, [])
  return (
    <>
      <h1>Your orders</h1>
      {orders.length === 0 && <p className="muted">No orders yet.</p>}
      {orders.map((o) => <div className="row" key={o.id}><span>Order #{o.id}</span><span>{formatPrice(o.total)}</span></div>)}
    </>
  )
}
