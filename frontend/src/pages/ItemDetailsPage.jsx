import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";

const API_URL = "http://localhost:5001/api/items";

export default function ItemDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [status, setStatus] = useState("Open");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const loadItem = async () => {
      try {
        const res = await fetch(`${API_URL}/${id}`);
        if (!res.ok) throw new Error("Item not found");
        const data = await res.json();
        setItem(data);
        setStatus(data.status);
        setLocation(data.location);
        setDescription(data.description || "");
      } catch (err) {
        setError(err.message);
      }
    };
    loadItem();
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      setMessage("");
      setError("");
      const res = await fetch(`${API_URL}/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status, location, description }),
      });
      if (!res.ok) throw new Error("Failed to update item");
      const updated = await res.json();
      setItem(updated);
      setMessage("Item updated in MongoDB!");
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async () => {
    try {
      const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete item");
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  };

  if (error) return <p className="error">{error}</p>;
  if (!item) return <p>Loading details...</p>;

  return (
    <section className="details">
      <Link to="/" className="btn-secondary">← Back to Board</Link>
      <h2>{item.title}</h2>
      <p><strong>Type:</strong> {item.type} | <strong>Category:</strong> {item.category}</p>
      <p><strong>Contact:</strong> {item.contactInfo}</p>

      {message && <p className="success">{message}</p>}

      <form className="form" onSubmit={handleUpdate}>
        <label>
          Status
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="Open">Open</option>
            <option value="Claimed">Claimed</option>
          </select>
        </label>

        <label>
          Location
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            required
          />
        </label>

        <label>
          Description
          <textarea
            rows="3"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </label>

        <div className="card-actions">
          <button type="submit">Save Changes</button>
          <button type="button" className="btn-danger" onClick={handleDelete}>
            Delete Item
          </button>
        </div>
      </form>
    </section>
  );
}
