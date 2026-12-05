import { describe, it, expect } from 'vitest'
import reducer, { addToCart } from '../../src/store/cartSlice'

describe('cartSlice', () => {
  it('increments qty for the same product', () => {
    let s = reducer(undefined, addToCart({ id: 1, name: 'A', price: 2 }))
    s = reducer(s, addToCart({ id: 1, name: 'A', price: 2 }))
    expect(s.items[0].qty).toBe(2)
  })
})
