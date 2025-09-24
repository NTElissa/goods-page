import { useState } from "react";
import axios from "axios";
import "./GoodsPage.css"; 

export default function GoodsForm({ onAdd }) {
  const [form, setForm] = useState({
    name: "",
    category: "",
    price: "",
    quantity: "",
    description: ""
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.category || !form.price) return;

    try {
      const res = await axios.post("http://localhost:5000/api/goods", {
        ...form,
        price: parseFloat(form.price),
        quantity: parseInt(form.quantity) || 0,
      });
      onAdd(res.data);
      setForm({ name: "", category: "", price: "", quantity: "", description: "" });
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form-container">
      <div className="form-grid">
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          className="form-input"
        />
        <input
          type="text"
          name="category"
          placeholder="Category"
          value={form.category}
          onChange={handleChange}
          className="form-input"
        />
        <input
          type="number"
          name="price"
          placeholder="Price"
          value={form.price}
          onChange={handleChange}
          className="form-input"
        />
        <input
          type="number"
          name="quantity"
          placeholder="Quantity"
          value={form.quantity}
          onChange={handleChange}
          className="form-input"
        />
      </div>
      <textarea
        name="description"
        placeholder="Description"
        value={form.description}
        onChange={handleChange}
        className="form-textarea"
      />
      <button type="submit" className="form-button">
        Add Good
      </button>
    </form>
  );
}
