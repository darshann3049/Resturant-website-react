import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { totalItems } = useCart();

  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <NavLink className="logo" to="/">
          Tokyo<span>Ramen</span>
        </NavLink>

        <button
          id="hamburger"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? "✕" : "☰"}
        </button>

        <nav className={`nav ${open ? "open" : ""}`}>
          {[
            { to: "/", label: "Home" },
            { to: "/menu", label: "Menu" },
            { to: "/gallery", label: "Gallery" },
            { to: "/about", label: "About" },
            { to: "/contact", label: "Contact" },
            { to: "/cart", label: totalItems > 0 ? `Cart (${totalItems})` : "Cart" },
          ].map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              className={({ isActive }) => (isActive ? "active" : "")}
              onClick={() => setOpen(false)}
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}