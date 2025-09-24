import { Routes, Route, Link } from "react-router-dom";
import GoodsPage from "./components/GoodsPage";
import "./index.css"; 

export default function App() {
  return (
    <div className="app-container">
      <nav className="app-nav">
        <Link to="/">Home</Link>
        <Link to="/goods">Goods</Link>
      </nav>

      <div className="app-content">
        <Routes>
          <Route
            path="/"
            element={
              <div className="page-container">
                <h1 className="page-title">Welcome to Goods App</h1>
              </div>
            }
          />
          <Route
            path="/goods"
            element={
              <div className="page-container">
                <GoodsPage />
              </div>
            }
          />
        </Routes>
      </div>
    </div>
  );
}
