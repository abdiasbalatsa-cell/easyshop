import { useEffect, useMemo, useState } from 'react'
import { CartContext } from './cartContext'

const STORAGE_KEY = 'easyshop-cart'

function loadCart() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    const parsed = stored ? JSON.parse(stored) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadCart)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      // storage unavailable: cart stays in memory only
    }
  }, [items])

  const value = useMemo(() => {
    const addToCart = (product) => {
      setItems((current) => {
        const existing = current.find((item) => item.id === product.id)
        if (existing) {
          return current.map((item) =>
            item.id === product.id ? { ...item, qty: item.qty + 1 } : item
          )
        }
        return [...current, { ...product, qty: 1 }]
      })
    }

    const removeFromCart = (id) => {
      setItems((current) => current.filter((item) => item.id !== id))
    }

    const setQty = (id, qty) => {
      const safeQty = Math.max(1, Math.floor(Number(qty) || 1))
      setItems((current) =>
        current.map((item) =>
          item.id === id ? { ...item, qty: safeQty } : item
        )
      )
    }

    const clearCart = () => setItems([])

    const total = items.reduce(
      (sum, item) => sum + item.price * item.qty,
      0
    )
    const count = items.reduce((sum, item) => sum + item.qty, 0)

    return {
      items,
      total,
      count,
      addToCart,
      removeFromCart,
      setQty,
      clearCart
    }
  }, [items])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
