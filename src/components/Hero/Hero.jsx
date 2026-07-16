import React from 'react'

import "./Hero.css";
import heroImg from "../../assets/images/image.png";

function Hero() {
  return (
    <section className="hero">
      <div className="container hero-container">
        <div className="hero-left">
            <p>Look Stylish Be Stylish.</p>
          <h1>
            Look Stylish <br />
            Be Stylish.
          </h1>

          <p>
            Before starting this business you should have ideas
            about the market and products to compete with
            the existing businesses.
          </p>

          <button>Join Shop</button>
        </div>

        <div className="hero-right">
          <img src="src/assets/images/image.png" alt="Backpack" />
        </div>
      </div>
    </section>
  );
}

export default Hero;