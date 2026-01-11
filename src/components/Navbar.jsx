import React from "react";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-logo">MASKA</div>
      
      <div className="nav-links">
        <a className="nav-item">Shop</a>
        <a className="nav-item">Our Story</a>
        <a className="nav-item">Recipes</a>
        <a className="nav-item">Contact</a>
      </div>
    </nav>
  );
}