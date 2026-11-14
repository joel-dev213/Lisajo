// Small status chip. `tone` is one of ok | warn | bad.
export default function Pill({ tone = "ok", children }) {
  return <span className={`pill ${tone}`}>{children}</span>;
}
