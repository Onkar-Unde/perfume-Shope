import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Style/Navbar.css";

// Change the brand name here
const BRAND = "Avenue";

function Logo() {
  return (
    <>
      <svg className="logo-mark" viewBox="0 0 48 48" aria-hidden="true">
        <rect width="48" height="48" rx="3" fill="#c9a86a" />
        <path d="M11 36 24 11l13 25" fill="none" stroke="#1c1b19" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="24" cy="32" r="3" fill="#faf8f4" />
      </svg>
      <span className="logo-name">{BRAND}</span>
    </>
  );
}

const links = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Gallery" },
  { to: "/", label: "Bestsellers" },
  { to: "/shop", label: "New Arrivals" },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const close = () => setOpen(false);

  // Close the mobile menu with the Escape key
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="nav-wrap">
      <nav className="navbar">
        <Link to="/" className="logo" onClick={close}>
          <Logo />
        </Link>

        <button
          className={`hamburger ${open ? "open" : ""}`}
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label="Menu"
        >
          <span />
          <span />
        </button>

        <div className={`nav-menu ${open ? "show" : ""}`}>
          <ul className="nav-links">
            {links.map((link) => (
              <li key={link.label}>
                <Link to={link.to} onClick={close}>
                  <span className="roll" data-text={link.label}>{link.label}</span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="auth-links">
            <Link to="/cart" onClick={close} aria-current={pathname === "/cart" ? "page" : undefined}>
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 8h14l-1 13H6L5 8Zm4 2V7a3 3 0 0 1 6 0v3" />
              </svg>
              Cart
            </Link>
            <Link to="/login" className="login" onClick={close}>Log in</Link>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;