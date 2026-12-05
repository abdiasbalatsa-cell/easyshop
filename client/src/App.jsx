import { useRef, useState } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Products from './pages/Products'
import ProductDetails from './pages/ProductDetails'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Confirmation from './pages/Confirmation'
import { getProductById } from './data/products'
import { useCart } from './context/cartContext'

export default function App() {
  const [route, setRoute] = useState({ name: 'home' })
  const [lastOrder, setLastOrder] = useState(null)
  const [toast, setToast] = useState('')
  const { addToCart } = useCart()
  const toastTimer = useRef(null)

  const navigate = (name, params = {}) => {
    setRoute({ name, ...params })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const showToast = (text) => {
    setToast(text)
    window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(''), 2500)
  }

  const handleAdd = (product) => {
    addToCart(product)
    showToast(`${product.name} ajouté au panier`)
  }

  const handleView = (id) => navigate('product', { id })

  const handleSubmitted = (order) => {
    setLastOrder(order)
    navigate('confirmation')
  }

  const renderPage = () => {
    switch (route.name) {
      case 'products':
        return (
          <Products onAdd={handleAdd} onView={handleView} />
        )
      case 'product': {
        const product = getProductById(route.id)
        if (!product) {
          return (
            <section className="section">
              <div className="container">
                <div className="empty-state">
                  <h1>Produit introuvable</h1>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => navigate('products')}
                  >
                    Voir le catalogue
                  </button>
                </div>
              </div>
            </section>
          )
        }
        return (
          <ProductDetails
            product={product}
            onAdd={handleAdd}
            onBack={() => navigate('products')}
          />
        )
      }
      case 'cart':
        return <Cart onNavigate={navigate} />
      case 'checkout':
        return (
          <Checkout onNavigate={navigate} onSubmitted={handleSubmitted} />
        )
      case 'confirmation':
        return <Confirmation order={lastOrder} onNavigate={navigate} />
      default:
        return (
          <Home
            onNavigate={navigate}
            onAdd={handleAdd}
            onView={handleView}
          />
        )
    }
  }

  return (
    <div className="app">
      <Navbar current={route.name} onNavigate={navigate} />
      <main className="main">{renderPage()}</main>
      <Footer />
      {toast && (
        <div className="toast" role="status">
          {toast}
        </div>
      )}
    </div>
  )
}
