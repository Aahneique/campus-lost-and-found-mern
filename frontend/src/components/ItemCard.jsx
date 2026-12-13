import { Link } from "react-router";

export default function ItemCard({ item, onToggleStatus, onDelete }) {
  const nextStatus = item.status === "Open" ? "Claimed" : "Open";

  return (
    <div className="card">
      <div className="card-header">
        <span className={`badge ${item.type.toLowerCase()}`}>{item.type}</span>
        <span className={`status ${item.status.toLowerCase()}`}>{item.status}</span>
      </div>

      <h3>{item.title}</h3>
      <p><strong>Location:</strong> {item.location}</p>
      <p><strong>Category:</strong> {item.category}</p>
      {item.description && <p className="desc">{item.description}</p>}

      <div className="card-actions">
        <Link to={`/items/${item._id}`} className="btn-secondary">Details</Link>
        <button onClick={() => onToggleStatus(item._id, nextStatus)}>
          Mark {nextStatus}
        </button>
        <button className="btn-danger" onClick={() => onDelete(item._id)}>
          Delete
        </button>
      </div>
    </div>
  );
}
