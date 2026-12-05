import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts } from '../store/productSlice'
import ProductList from '../components/product/ProductList'
import Loader from '../components/common/Loader'

export default function ProductListing() {
  const dispatch = useDispatch()
  const { list, status } = useSelector((s) => s.products)
  const [q, setQ] = useState('')
  useEffect(() => { dispatch(fetchProducts()) }, [dispatch])
  const filtered = list.filter((p) => p.name.toLowerCase().includes(q.toLowerCase()))
  return (
    <>
      <h1>Products</h1>
      <input placeholder="Search products" value={q} onChange={(e) => setQ(e.target.value)} style={{ maxWidth: 320, marginBottom: 16 }} />
      {status === 'loading' ? <Loader /> : <ProductList products={filtered} />}
    </>
  )
}
