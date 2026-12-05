import { SHOP_NAME, WHATSAPP_NUMBER } from '../config'

export default function Footer() {
  const phone = String(WHATSAPP_NUMBER).replace(/\D/g, '')

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <strong>{SHOP_NAME}</strong>
          <p className="muted">
            Votre boutique en ligne — commandez simplement via WhatsApp.
          </p>
        </div>
        <div className="footer-links">
          <a href={`https://wa.me/${phone}`} target="_blank" rel="noreferrer">
            Nous contacter
          </a>
          <span className="muted">Paiement à la livraison</span>
        </div>
      </div>
    </footer>
  )
}
