import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import GoodsForm from "./GoodsForm";
import GoodsList from "./GoodsList";
import GoodsReport from "./GoodsReport";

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
      <div className="rounded-4xl bg-gradient-to-r from-slate-900 via-slate-800 to-slate-700 p-8 text-white shadow-xl shadow-slate-300">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-slate-300">Dashboard</p>
            <h1 className="text-4xl font-semibold">Goods Inventory</h1>
          </div>
          <p className="max-w-xl text-slate-200">
            Simple inventory dashboard with stock report, add new goods, and a compact table view for the latest items.
          </p>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <GoodsReport />
        <GoodsForm onAdd={addGood} />
      </div>

      <div className="rounded-4xl bg-white p-6 shadow-lg shadow-slate-200">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">Recent Goods</h2>
            <p className="text-sm text-slate-500">Table shows a small set of goods for a beginner-friendly dashboard.</p>
          </div>
          <p className="text-sm text-slate-500">Total items: {goods.length}</p>
        </div>
        <GoodsList goods={goods} onUpdate={updateGood} onDelete={deleteGood} />
      </div>
    </section>
  );
}
