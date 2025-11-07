export default function Modal({ title, desc, onClose }) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>{title}</h2>
        <p>{desc}</p>
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}
