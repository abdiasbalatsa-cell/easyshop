import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <section>
      <h1>Everyday tech and home essentials</h1>
      <p className="muted">Browse the catalogue and check out in a few clicks.</p>
      <Link to="/products" className="btn">Shop all products</Link>
    </section>
  )
}
