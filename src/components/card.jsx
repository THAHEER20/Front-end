import "../index.css";

function Card({ title, children }) {
  return (
    <div className="card">
      {title && <h3>{title}</h3>}
      {children && <p>{children}</p>}
    </div>
  );
}

export default Card;
