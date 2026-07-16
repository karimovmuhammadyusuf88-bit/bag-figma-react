import React from 'react'

import "./Categories.css";

import water from "../../assets/icons/Feature image01.png";
import charging from "../../assets/icons/Feature image02.png";
import leather from "../../assets/icons/Feature image03.png";
import clothes from "../../assets/icons/Feature image04.png";


function Categories() {
  const bags = [
    { id: 1, image: water },
    { id: 2, image: charging },
    { id: 3, image: leather },
    { id: 4, image: clothes },
  ];

  return (
    <section className="categories">
      <div className="container">

        <div className="tabs">
          <button>Water Resistant</button>
          <button className="active">Charging System</button>
          <button>Artificial Leather</button>
          <button>Modern Clothes</button>
        </div>

        <div className="line"></div>
        <div className="bags">
          {bags.map((bag) => (
            <div className="bag-card" key={bag.id}>
              <img src={bag.image} alt="bag" />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Categories;