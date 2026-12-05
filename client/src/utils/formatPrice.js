const formatter = new Intl.NumberFormat('fr-FR', {
  maximumFractionDigits: 0
})

export const formatPrice = (value) => {
  const amount = Number(value)
  const safe = Number.isFinite(amount) ? amount : 0
  return `${formatter.format(safe)} FCFA`
}
