import { Routes, Route, NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import GoodsPage from "./components/GoodsPage";
import Login from "./components/Login";
import Signup from "./components/Signup";
import "./index.css";

function Home() {
  return (
    <div className="rounded-3xl bg-white p-8 shadow-lg shadow-slate-200">
      <h1 className="text-3xl font-semibold text-slate-900 mb-3">Welcome to Goods App</h1>
      <p className="text-slate-600">A simple inventory dashboard for beginner developers.</p>
    </div>
  );
}

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <header className="border-b border-slate-200 bg-slate-950/95">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-4 text-sm text-slate-100">
          <div className="text-lg font-semibold">Goods App</div>
          <nav className="flex flex-wrap gap-2">
            <NavLink to="/" className="rounded-full px-4 py-2 text-slate-300 hover:bg-slate-800 hover:text-white">Home</NavLink>
            {isLoggedIn && <NavLink to="/goods" className="rounded-full px-4 py-2 text-slate-300 hover:bg-slate-800 hover:text-white">Goods</NavLink>}
            {!isLoggedIn && <NavLink to="/login" className="rounded-full px-4 py-2 text-slate-300 hover:bg-slate-800 hover:text-white">Login</NavLink>}
            {!isLoggedIn && <NavLink to="/signup" className="rounded-full px-4 py-2 text-slate-300 hover:bg-slate-800 hover:text-white">Signup</NavLink>}
            {isLoggedIn && (
              <button onClick={handleLogout} className="rounded-full px-4 py-2 text-slate-300 hover:bg-slate-800 hover:text-white">
                Logout
              </button>
            )}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/goods" element={<GoodsPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>
      </main>
    </div>
  );
}
