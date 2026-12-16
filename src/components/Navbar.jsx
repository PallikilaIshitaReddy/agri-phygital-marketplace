import { NavLink, Link } from "react-router-dom";
import { Sprout } from "lucide-react";

export default function Navbar({ orderCount, userProfile }) {
  return (
    <header className="navbar">
      <Link to="/" className="brand" style={{ color: "white", textDecoration: "none" }}>
        <Sprout size={24} />
        <span>KrishiSetu Phygital</span>
      </Link>
      <nav className="nav-links">
        <NavLink to="/" end>Overview</NavLink>
        <NavLink to="/marketplace">Farmer Marketplace</NavLink>
        <NavLink to="/vle">VLE Micro-Franchise ({orderCount})</NavLink>
        <NavLink to="/admin">Admin & Batches</NavLink>
      </nav>
      {userProfile?.name && (
        <span className="user-chip">
          {userProfile.name} • {userProfile.village}
        </span>
      )}
    </header>
  );
}