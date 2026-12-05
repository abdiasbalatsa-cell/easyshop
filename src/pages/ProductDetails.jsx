import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { getProduct } from '../services/productService'
import { addToCart } from '../store/cartSlice'
import { formatPrice } from '../utils/formatPrice'
import Button from '../components/common/Button'
import Loader from '../components/common/Loader'

export default function ProductDetails() {
  const { id } = useParams()
  const dispatch = useDispatch()
  const [product, setProduct] = useState(null)
  useEffect(() => { getProduct(id).then(setProduct) }, [id])
  if (!product) return <Loader />
  return (
    <section>
      <h1>{product.name}</h1>
      <p>{product.description}</p>
      <p className="price">{formatPrice(product.price)}</p>
      <Button onClick={() => dispatch(addToCart(product))}>Add to cart</Button>
    </section>
  )
}
