import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import GoodsForm from "./GoodsForm";
import GoodsList from "./GoodsList";

export default function GoodsPage() {
  const [goods, setGoods] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

    axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    axios.get("http://localhost:5000/api/goods")
      .then(res => setGoods(res.data))
      .catch(err => {
        if (err.response?.status === 401) navigate("/login");
        else console.error(err);
      });
  }, [navigate]);

  const addGood = (good) => setGoods([...goods, good]);
  const updateGood = (updated) =>
    setGoods(goods.map(g => g._id === updated._id ? updated : g));
  const deleteGood = (id) =>
    setGoods(goods.filter(g => g._id !== id));

  return (
    <section className="space-y-8">
      <div className="rounded-4xl bg-white p-8 shadow-lg shadow-slate-200">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Inventory</p>
            <h1 className="text-4xl font-semibold text-slate-900">Goods Management</h1>
          </div>
          <p className="max-w-xl text-slate-600">
            Add, edit, and remove goods using a responsive Tailwind-based interface.
          </p>
        </div>
      </div>

      <GoodsForm onAdd={addGood} />
      <GoodsList goods={goods} onUpdate={updateGood} onDelete={deleteGood} />
    </section>
  );
}
