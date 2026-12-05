export const PRODUCTS = [
  {
    id: 1,
    name: 'Samsung Galaxy A15',
    category: 'Smartphones',
    price: 250000,
    emoji: '📱',
    description:
      'Écran AMOLED 6,5", 128 Go de stockage et une batterie 5000 mAh pour tenir toute la journée.'
  },
  {
    id: 2,
    name: 'Écouteurs Bluetooth',
    category: 'Audio',
    price: 15000,
    emoji: '🎧',
    description:
      'Écouteurs sans fil légers avec boîtier de charge, commandes tactiles et son clair.'
  },
  {
    id: 3,
    name: 'Casque sans fil',
    category: 'Audio',
    price: 45000,
    emoji: '🎵',
    description:
      'Casque circum-aural confortable avec réduction de bruit et 30 heures d’autonomie.'
  },
  {
    id: 4,
    name: 'Clavier mécanique',
    category: 'Informatique',
    price: 35000,
    emoji: '⌨️',
    description:
      'Clavier compact avec switches mécaniques, rétroéclairage et disposition AZERTY.'
  },
  {
    id: 5,
    name: 'Hub USB-C 7 ports',
    category: 'Informatique',
    price: 20000,
    emoji: '🔌',
    description:
      'HDMI, USB 3.0, lecteur SD et charge rapide 100 W dans un boîtier aluminium.'
  },
  {
    id: 6,
    name: 'Lampe de bureau LED',
    category: 'Maison',
    price: 12500,
    emoji: '💡',
    description:
      'Lampe réglable en intensité et en température de couleur, avec port de charge USB.'
  },
  {
    id: 7,
    name: 'Montre connectée',
    category: 'Accessoires',
    price: 60000,
    emoji: '⌚',
    description:
      'Suivi d’activité, fréquence cardiaque, notifications et étanchéité au quotidien.'
  },
  {
    id: 8,
    name: 'Chargeur rapide 65 W',
    category: 'Accessoires',
    price: 18000,
    emoji: '🔋',
    description:
      'Chargeur GaN compact avec deux ports USB-C et un port USB-A pour tous vos appareils.'
  }
]

export const getProductById = (id) =>
  PRODUCTS.find((product) => product.id === Number(id))
