import React from 'react'

 import "./Products.css";

import bag1 from "../../assets/images/image (2).png";
import bag2 from "../../assets/images/image (3).png";
import bag3 from "../../assets/images/image (4).png";
import bag4 from "../../assets/images/image (5).png";


import bag5 from "../../assets/images/image (6).png";
import bag6 from "../../assets/images/image (7).png";
import bag7 from "../../assets/images/image (8).png";
import bag8 from "../../assets/images/image (9).png";

function Products() {
  const products = [
    {
      id: 1,
      image: bag1,
    },
    {
      id: 2,
      image: bag2,
    },
    {
      id: 3,
      image: bag3,

    },
    {
      id: 4,
      image: bag4,
    },
    {
      id: 5,
      image: bag5,

    },
    {
      id: 6,
      image: bag6,

    },
    {
      id: 7,
      image: bag7,

    },
    {
      id: 8,
      image: bag8,

    },
  ];

  return (
    <section className="products">
                <div className="products-title">
          <h2>Our Available Product</h2>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
          </p>
        </div>
      <div className="container">



        <div className="products-wrapper">
          {products.map((item) => (
            <div className="product-card" key={item.id}>
              <img src={item.image} alt={item.title} />

              <h3>{item.title}</h3>

              <span>{item.price}</span>

              <button>Buy Now</button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Products;