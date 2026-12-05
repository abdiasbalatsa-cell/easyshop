import { useSelector } from 'react-redux'

export function useCart() {
  const items = useSelector((s) => s.cart.items)
  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0)
  return { items, total }
}
