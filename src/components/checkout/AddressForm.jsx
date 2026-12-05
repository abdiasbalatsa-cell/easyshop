export default function AddressForm({ value, onChange }) {
  const set = (k) => (e) => onChange({ ...value, [k]: e.target.value })
  return (
    <>
      <input placeholder="Full name" value={value.name} onChange={set('name')} required />
      <input placeholder="Address" value={value.address} onChange={set('address')} required />
      <input placeholder="City" value={value.city} onChange={set('city')} required />
    </>
  )
}
