import { describe, it, expect } from 'vitest'
import { formatPrice } from '../src/utils/formatPrice'

describe('formatPrice', () => {
  it('formats with two decimals', () => expect(formatPrice(5)).toBe('$5.00'))
})
