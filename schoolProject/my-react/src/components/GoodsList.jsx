import axios from "axios";
import { useState } from "react";

export default function GoodsList({ goods, onUpdate, onDelete }) {
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({});
  const visibleGoods = goods.slice(0, 6);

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

      {goods.length > 0 ? (
        <div className="overflow-x-auto rounded-3xl border border-slate-200 bg-slate-50 p-4">
          <table className="min-w-full text-left text-sm text-slate-700">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500">
                <th className="py-3 px-3">Name</th>
                <th className="py-3 px-3">Category</th>
                <th className="py-3 px-3">Price</th>
                <th className="py-3 px-3">Qty</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {visibleGoods.map((good) => (
                <tr key={good._id}>
                  <td className="py-3 px-3 font-medium text-slate-900">{good.name}</td>
                  <td className="py-3 px-3 text-slate-600">{good.category}</td>
                  <td className="py-3 px-3 text-slate-600">${good.price}</td>
                  <td className="py-3 px-3 text-slate-600">{good.quantity}</td>
                  <td className="py-3 px-3">
                    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${good.quantity > 0 ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-800"}`}>
                      {good.quantity > 0 ? "In stock" : "Out of stock"}
                    </span>
                  </td>
                  <td className="py-3 px-3">
                    <button onClick={() => handleEdit(good)} className="mr-2 rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white transition hover:bg-slate-700">
                      Edit
                    </button>
                    <button onClick={() => handleDelete(good._id)} className="rounded-full border border-rose-300 px-3 py-1 text-xs font-semibold text-rose-600 transition hover:bg-rose-50">
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}

      {goods.length > visibleGoods.length ? (
        <p className="text-sm text-slate-500">Showing {visibleGoods.length} of {goods.length} goods.</p>
      ) : null}

      {editId ? (
        <div className="rounded-3xl bg-white p-6 shadow-lg shadow-slate-200">
          <h3 className="mb-4 text-lg font-semibold text-slate-900">Edit good</h3>
          <div className="grid gap-3 sm:grid-cols-2">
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
            className="mt-4 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none"
            placeholder="Description"
          />
          <div className="mt-4 flex flex-wrap gap-3">
            <button onClick={handleUpdate} className="rounded-3xl bg-slate-900 px-5 py-3 text-white transition hover:bg-slate-700">
              Save
            </button>
            <button onClick={() => setEditId(null)} className="rounded-3xl border border-slate-300 px-5 py-3 text-slate-700 transition hover:bg-slate-50">
              Cancel
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
