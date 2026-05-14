import { Routes, Route, NavLink, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import GoodsPage from "./components/GoodsPage";
import Login from "./components/Login";
import Signup from "./components/Signup";
import "./index.css";

const navLinkClass = ({ isActive }) =>
  `rounded-full px-4 py-2 transition ${isActive ? "bg-slate-100 text-slate-900" : "text-slate-300 hover:bg-slate-800 hover:text-white"}`;

function Home() {
  return (
    <div className="rounded-3xl bg-white/90 p-10 shadow-xl shadow-slate-200">
      <h1 className="text-4xl font-semibold text-slate-900 mb-4">Welcome to Goods App</h1>
      <p className="text-slate-600 max-w-xl">
        Manage inventory with a clean UI, then use the login and signup pages to build the auth flow.
      </p>
    </div>
  );
}

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-slate-950/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 text-sm text-slate-100">
          <div className="text-lg font-semibold tracking-tight">Goods App</div>
          <nav className="flex flex-wrap items-center gap-2">
            <NavLink to="/" className={navLinkClass}>Home</NavLink>
            {isLoggedIn && <NavLink to="/goods" className={navLinkClass}>Goods</NavLink>}
            {!isLoggedIn && <NavLink to="/login" className={navLinkClass}>Login</NavLink>}
            {!isLoggedIn && <NavLink to="/signup" className={navLinkClass}>Signup</NavLink>}
            {isLoggedIn && (
              <button onClick={handleLogout} className="rounded-full px-4 py-2 text-slate-300 hover:bg-slate-800 hover:text-white transition">
                Logout
              </button>
            )}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-10">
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
