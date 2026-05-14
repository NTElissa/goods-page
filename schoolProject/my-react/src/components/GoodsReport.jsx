import { useEffect, useState } from "react";
import axios from "axios";

export default function GoodsReport() {
  const [report, setReport] = useState({
    totalGoods: 0,
    inStockGoods: 0,
    outOfStockGoods: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    axios.get("http://localhost:5000/api/goods/report")
      .then((res) => {
        setReport(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="rounded-4xl bg-white p-8 shadow-lg shadow-slate-200">
      <div className="mb-6">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Goods Dashboard</p>
        <h2 className="text-3xl font-semibold text-slate-900">Stock Report</h2>
        <p className="max-w-2xl text-slate-600">
          This report shows the total goods and how many items are currently in stock or out of stock.
        </p>
      </div>

      {loading ? (
        <div className="rounded-3xl bg-slate-50 p-6 text-slate-600">Loading report...</div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 text-center">
            <p className="text-sm uppercase tracking-[0.25em] text-slate-500">Total goods</p>
            <p className="mt-4 text-4xl font-semibold text-slate-900">{report.totalGoods}</p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-emerald-50 p-6 text-center">
            <p className="text-sm uppercase tracking-[0.25em] text-emerald-700">In stock</p>
            <p className="mt-4 text-4xl font-semibold text-emerald-900">{report.inStockGoods}</p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-rose-50 p-6 text-center">
            <p className="text-sm uppercase tracking-[0.25em] text-rose-700">Out of stock</p>
            <p className="mt-4 text-4xl font-semibold text-rose-900">{report.outOfStockGoods}</p>
          </div>
        </div>
      )}
    </div>
  );
}
