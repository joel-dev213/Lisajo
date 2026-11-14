// Centered overlay dialog. Clicking the backdrop calls `onClose`.
export default function Modal({ onClose, children }) {
  return (
    <div className="modal" onClick={onClose} role="presentation">
      <div
        className="card"
        role="dialog"
        aria-modal="true"
        onClick={(event) => event.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}
