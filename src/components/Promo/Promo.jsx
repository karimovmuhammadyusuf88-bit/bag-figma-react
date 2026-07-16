import React from 'react'

import "./Promo.css";
import promoImg from "../../assets/images/image (1).png";

function Promo() {
  return (
    <section className="promo">
      <div className="container promo-container">

        <div className="promo-image">
          <img src={promoImg} alt="Backpack" />

          <div className="discount">
            <span>30%</span>
            <p>OFF</p>
          </div>
        </div>

        <div className="promo-content">
            <p>Creative bag only for you.</p>
          <h2>Creative Bag Only For You.</h2>

          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit.
            Tempore, saepe. Lorem ipsum dolor sit amet consectetur
            adipisicing elit.
          </p>

          <button>See More</button>
        </div>

      </div>
    </section>
  );
}

export default Promo;