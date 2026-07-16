import React from 'react'

import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="container">

        <div className="footer-wrapper">

          <div className="footer-box">
            <h2>BaG</h2>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Sed do eiusmod tempor incididunt.
            </p>
          </div>

          <div className="footer-box">
            <h3>Special Categories</h3>

            <ul>
              <li>Water Resistant</li>
              <li>Charging System</li>
              <li>Artificial Leather</li>
              <li>Modern Clothes</li>
            </ul>
          </div>

          <div className="footer-box">
            <h3>Contact Us</h3>

            <ul>
              <li>(808) 555-0111</li>
              <li>michelle.rivera@example.com</li>
              <li>www.codehow.com</li>
            </ul>
          </div>

          <div className="footer-box">
            <h3>News Letter</h3>

            <div className="footer-input">
              <input
                type="email"
                placeholder="Enter your email"
              />

              <button>Subscribe</button>
            </div>
          </div>

        </div>

      </div>
    </footer>
  );
}

export default Footer;