// Surface container. Optionally renders a header with an optional action slot.
export default function Card({ title, action, className = "", children, ...props }) {
  const classes = ["card", className].filter(Boolean).join(" ");

  return (
    <div className={classes} {...props}>
      {title ? (
        <div className="card-head">
          <h2>{title}</h2>
          {action}
        </div>
      ) : null}
      {children}
    </div>
  );
}
