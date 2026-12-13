import { useEffect, useState } from "react";
import FilterBar from "../components/FilterBar";
import ItemCard from "../components/ItemCard";

const API_URL = "http://localhost:5001/api/items";

export default function HomePage() {
  const [items, setItems] = useState([]);
  const [type, setType] = useState("All");
  const [status, setStatus] = useState("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchItems = async () => {
      try {
        setLoading(true);
        setError("");
        const params = new URLSearchParams({ type, status, search });
        const res = await fetch(`${API_URL}?${params.toString()}`);
        if (!res.ok) throw new Error("Failed to load items");
        const data = await res.json();
        setItems(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchItems();
  }, [type, status, search]);

  const handleToggleStatus = async (id, newStatus) => {
    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (!res.ok) throw new Error("Failed to update status");
      const updated = await res.json();
      setItems((prev) => prev.map((item) => (item._id === id ? updated : item)));
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete item");
      setItems((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section>
      <h1>Lost &amp; Found Board</h1>
      <FilterBar
        type={type}
        setType={setType}
        status={status}
        setStatus={setStatus}
        search={search}
        setSearch={setSearch}
      />

      {error && <p className="error">{error}</p>}
      {loading ? (
        <p>Loading items...</p>
      ) : items.length === 0 ? (
        <p>No items match your filters yet. Try posting one!</p>
      ) : (
        <div className="grid">
          {items.map((item) => (
            <ItemCard
              key={item._id}
              item={item}
              onToggleStatus={handleToggleStatus}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </section>
  );
}
