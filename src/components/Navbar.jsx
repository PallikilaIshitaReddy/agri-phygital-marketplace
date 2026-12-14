import { NavLink } from "react-router-dom";
import { Sprout } from "lucide-react";

export default function Navbar({ orderCount }) {
  return (
    <header className="navbar">
      <div className="brand">
        <Sprout size={24} />
        <span>KrishiSetu Phygital</span>
      </div>
      <nav className="nav-links">
        <NavLink to="/" end>Farmer Marketplace</NavLink>
        <NavLink to="/vle">VLE Micro-Franchise ({orderCount})</NavLink>
        <NavLink to="/admin">Admin & Batches</NavLink>
      </nav>
    </header>
  );
}