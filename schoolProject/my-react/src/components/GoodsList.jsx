import axios from "axios";
import { useState } from "react";
import "./GoodsPage.css";

export default function GoodsList({ goods, onUpdate, onDelete }) {
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({});

  const handleEdit = (good) => {
    setEditId(good._id);
    setForm(good);
  };

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleUpdate = async () => {
    try {
      const res = await axios.put(`http://localhost:5000/api/goods/${editId}`, form);
      onUpdate(res.data);
      setEditId(null);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/goods/${id}`);
      onDelete(id);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <ul className="goods-list">
      {goods.map((good) => (
        <li key={good._id} className="goods-item">
          {editId === good._id ? (
            <div>
              <input name="name" value={form.name} onChange={handleChange} className="form-input mb" />
              <input name="category" value={form.category} onChange={handleChange} className="form-input mb" />
              <input name="price" value={form.price} onChange={handleChange} className="form-input mb" />
              <input name="quantity" value={form.quantity} onChange={handleChange} className="form-input mb" />
              <textarea name="description" value={form.description} onChange={handleChange} className="form-textarea mb" />
              <button onClick={handleUpdate} className="button-save mr">Save</button>
              <button onClick={() => setEditId(null)} className="button-cancel">Cancel</button>
            </div>
          ) : (
            <div>
              <h2 className="goods-title">{good.name}</h2>
              <p>Category: {good.category}</p>
              <p>Price: ${good.price}</p>
              <p>Quantity: {good.quantity}</p>
              <p className="goods-description">{good.description}</p>
              <div className="goods-actions">
                <button onClick={() => handleEdit(good)} className="button-edit mr">Edit</button>
                <button onClick={() => handleDelete(good._id)} className="button-delete">Delete</button>
              </div>
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}
