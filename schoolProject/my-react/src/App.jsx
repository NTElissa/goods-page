import { Routes, Route, Link } from "react-router-dom";
import GoodsPage from "./components/GoodsPage";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-blue-700 text-white p-4 flex gap-6">
        <Link to="/">Home</Link>
        <Link to="/goods">Goods</Link>
      </nav>

      <div className="p-6">
        <Routes>
          <Route path="/" element={<h1 className="text-2xl">Welcome to Goods App</h1>} />
          <Route path="/goods" element={<GoodsPage />} />
        </Routes>
      </div>
    </div>
  );
}
