import { SHOP_NAME } from '../config'
import { formatPrice } from './formatPrice'

export function buildOrderMessage({ name, address, phone }, items, total) {
  const lines = items.map(
    (item) => `- ${item.name} — ${item.qty} × ${formatPrice(item.price)}`
  )

  return [
    `Nouvelle commande — ${SHOP_NAME}`,
    '',
    'Bonjour, je souhaite commander les articles suivants :',
    '',
    ...lines,
    '',
    `Total : ${formatPrice(total)}`,
    '',
    `Nom : ${name}`,
    `Adresse : ${address}`,
    `Téléphone : ${phone}`,
    '',
    'Merci de me confirmer la disponibilité et les modalités de livraison.'
  ].join('\n')
}

export function buildWhatsAppLink(number, message) {
  const digits = String(number).replace(/\D/g, '')
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
}
