import { useState } from "react";
import { useNavigate } from "react-router";

const API_URL = "http://localhost:5001/api/items";

export default function PostItemPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    type: "Lost",
    category: "Electronics",
    location: "",
    description: "",
    contactInfo: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      setError("");
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to post item");
      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section>
      <h1>Post a Lost or Found Item</h1>
      {error && <p className="error">{error}</p>}

      <form className="form" onSubmit={handleSubmit}>
        <label>
          Title *
          <input
            type="text"
            name="title"
            required
            placeholder="e.g., Black Casio Calculator"
            value={formData.title}
            onChange={handleChange}
          />
        </label>

        <label>
          Type *
          <select name="type" value={formData.type} onChange={handleChange}>
            <option value="Lost">Lost</option>
            <option value="Found">Found</option>
          </select>
        </label>

        <label>
          Category
          <input
            type="text"
            name="category"
            value={formData.category}
            onChange={handleChange}
          />
        </label>

        <label>
          Location *
          <input
            type="text"
            name="location"
            required
            placeholder="e.g., Central Library 2nd Floor"
            value={formData.location}
            onChange={handleChange}
          />
        </label>

        <label>
          Contact Info *
          <input
            type="text"
            name="contactInfo"
            required
            placeholder="e.g., college email or phone"
            value={formData.contactInfo}
            onChange={handleChange}
          />
        </label>

        <label>
          Description
          <textarea
            name="description"
            rows="3"
            placeholder="Any identifying marks or extra details..."
            value={formData.description}
            onChange={handleChange}
          />
        </label>

        <button type="submit" disabled={submitting}>
          {submitting ? "Posting..." : "Submit Item"}
        </button>
      </form>
    </section>
  );
}
