import { useEffect, useState } from "react";
import axios from "axios";
import GoodsForm from "../components/GoodsForm";
import GoodsList from "../components/GoodsList";
import "./GoodsPage.css";

export default function GoodsPage() {
  const [goods, setGoods] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/goods")
      .then(res => setGoods(res.data))
      .catch(err => console.error(err));
  }, []);

  const addGood = (good) => setGoods([...goods, good]);
  const updateGood = (updated) =>
    setGoods(goods.map(g => g._id === updated._id ? updated : g));
  const deleteGood = (id) =>
    setGoods(goods.filter(g => g._id !== id));

  return (
    <div className="page-container">
      <h1 className="page-title">Goods Management</h1>
      <GoodsForm onAdd={addGood} />
      <GoodsList goods={goods} onUpdate={updateGood} onDelete={deleteGood} />
    </div>
  );
}
