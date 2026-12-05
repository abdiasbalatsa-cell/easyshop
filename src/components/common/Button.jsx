export default function Button({ variant = '', children, ...props }) {
  return <button className={`btn ${variant}`} {...props}>{children}</button>
}
