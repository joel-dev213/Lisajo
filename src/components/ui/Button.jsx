// Base button. `variant` picks the colour, `size` the density.
const VARIANT_CLASS = {
  default: "",
  primary: "pri",
};

export default function Button({
  variant = "default",
  size,
  className = "",
  type = "button",
  children,
  ...props
}) {
  const classes = ["btn", VARIANT_CLASS[variant] ?? "", size === "sm" ? "sm" : "", className]
    .filter(Boolean)
    .join(" ");

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
