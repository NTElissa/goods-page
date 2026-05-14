import axios from "axios";
import { useState } from "react";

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
    <div className="space-y-4">
      {goods.length === 0 ? (
        <div className="rounded-3xl bg-white p-8 text-center shadow-lg shadow-slate-200">
          <p className="text-slate-500">No goods yet — add one to get started.</p>
        </div>
      ) : null}

      <div className="grid gap-4">
        {goods.map((good) => (
          <div key={good._id} className="rounded-3xl bg-white p-6 shadow-lg shadow-slate-200">
            {editId === good._id ? (
              <div className="space-y-3">
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none"
                />
                <input
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none"
                />
                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    name="price"
                    value={form.price}
                    onChange={handleChange}
                    className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none"
                  />
                  <input
                    name="quantity"
                    value={form.quantity}
                    onChange={handleChange}
                    className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none"
                  />
                </div>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none"
                />
                <div className="flex flex-wrap gap-3">
                  <button onClick={handleUpdate} className="rounded-3xl bg-slate-900 px-5 py-3 text-white transition hover:bg-slate-700">
                    Save
                  </button>
                  <button onClick={() => setEditId(null)} className="rounded-3xl border border-slate-300 px-5 py-3 text-slate-700 transition hover:bg-slate-50">
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-semibold text-slate-900">{good.name}</h2>
                    <p className="text-sm text-slate-500">{good.category}</p>
                  </div>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-600">
                    ${good.price}
                  </span>
                </div>
                <div className="grid gap-2 sm:grid-cols-2 text-slate-600">
                  <p>Quantity: {good.quantity}</p>
                  <p>{good.description || "No description provided."}</p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <button onClick={() => handleEdit(good)} className="rounded-3xl bg-slate-900 px-5 py-3 text-white transition hover:bg-slate-700">
                    Edit
                  </button>
                  <button onClick={() => handleDelete(good._id)} className="rounded-3xl border border-rose-300 px-5 py-3 text-rose-600 transition hover:bg-rose-50">
                    Delete
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
