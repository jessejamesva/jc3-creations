export default function BookCard({ title, onClick }) {
  return (
    <div className="book" onClick={onClick}>
      <div className="spine">{title}</div>
    </div>
  );
}
