import React from 'react'

import "./Navbar.css";

function Navbar() {
  return (
    <header className="navbar">
      <div className="container">
        <div className="logo">
          <h2>BaG</h2>
        </div>

        <ul className="nav-links">
          <li><a href="#">Home</a></li>
          <li><a href="#">Feature</a></li>
          <li><a href="#">About</a></li>
          <li><a href="#">Product</a></li>
        </ul>

        <button className="shop-btn">Shop Now</button>
      </div>
    </header>
  );
}

export default Navbar;