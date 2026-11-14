// Thin styled wrappers so form controls stay consistent across the app.
export default function Input({ className = "", ...props }) {
  return <input className={className} {...props} />;
}
