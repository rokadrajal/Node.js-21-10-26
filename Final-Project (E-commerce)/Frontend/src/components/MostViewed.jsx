import React, { useState, useEffect } from "react";
import { FiChevronLeft, FiChevronRight, FiHeart, FiZoomIn } from "react-icons/fi";
import { FaShoppingCart } from "react-icons/fa";
import "./ui/MostViewed.css";


const PRODUCTS = [
  {
    id: 1,
    title: "Jack Wolfskin Men's Gecko Fleece Pullover",
    image: "/images/MostViewed/mostViewed1.png",
    price: 46,
    action: "Add to cart",
  },
  {
    id: 2,
    title: "Golden State Fruit California Fruit Gift Box",
    image: "/images/BestSellers/bestSeller6.png",
    price: 45,
    maxPrice: 51,
    action: "Choose variant",
  },
  {
    id: 3,
    title: "Douwe Egberts Excellent Aroma Whole Beans Coffee",
    image: "/images/BestSellers/bestSeller5.png",
    price: 31,
    action: "Add to cart",
  },
  {
    id: 4,
    title: "Cressi Pro Light Open Heel Diving Fin",
    image: "/images/BestSellers/bestSeller4.png",
    price: 55,
    oldPrice: 65,
    action: "Add to cart",
  },
  {
    id: 5,
    title: "Chef'n Buttercup Butter Maker",
    image: "/images/BestSellers/bestSeller3.png",
    price: 12,
    maxPrice: 14,
    action: "Add to cart",
  },
  {
    id: 6,
    title: "Celtic Cross iPhone 6 Case Eco Friendly Bamboo Wood Case",
    image: "/images/BestSellers/bestSeller2.png",
    price: 22,
    oldPrice: 25,
    action: "Add to cart",
  },
];

const money = (n) => `$${n.toFixed(2)}`;


function useVisibleCount() {
  const calc = () => {
    const w = window.innerWidth;
    if (w < 576) return 1;
    if (w < 992) return 2;
    if (w < 1200) return 3;
    return 4;
  };
  const [count, setCount] = useState(calc);

  useEffect(() => {
    const onResize = () => setCount(calc());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return count;
}

export default function MostViewed({ title = "MOST-VIEWED ITEMS", products = PRODUCTS }) {
  const visible = useVisibleCount();
  const maxIndex = Math.max(0, products.length - visible);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    setIndex((i) => Math.min(i, maxIndex));
  }, [maxIndex]);

  const prev = () => setIndex((i) => (i <= 0 ? maxIndex : i - 1));
  const next = () => setIndex((i) => (i >= maxIndex ? 0 : i + 1));

  return (
    <section className="most-section">
      <div className="most-wrap">
        <h2 className="most-heading">
          <span className="most-dot" />
          <span>{title}</span>
          <span className="most-dot" />
        </h2>

        <div className="most-slider">
          <button type="button" className="most-arrow left" onClick={prev} aria-label="Previous">
            <FiChevronLeft size={18} />
          </button>

          <div className="most-viewport">
            <div
              className="most-track"
              style={{ transform: `translateX(-${(index * 100) / visible}%)` }}
            >
              {products.map((p) => (
                <div className="most-item" style={{ flex: `0 0 ${100 / visible}%` }} key={p.id}>
                  <article className="most-card">
                    <a href={`#product-${p.id}`} className="most-img-box">
                      <img src={p.image} alt={p.title} className="most-img" loading="lazy" />
                    </a>

                    <h3 className="most-title" title={p.title}>
                      <a href={`#product-${p.id}`}>{p.title}</a>
                    </h3>

                    <p className="most-price">
                      {p.oldPrice && <span className="most-old">{money(p.oldPrice)}</span>}
                      {money(p.price)}
                      {p.maxPrice && <> – {money(p.maxPrice)}</>}
                    </p>

                    <div className="most-actions">
                      <button type="button" className="most-cart">
                        <FaShoppingCart size={13} />
                        {p.action}
                      </button>
                      <div className="most-icons">
                        <button type="button" aria-label="Add to wishlist">
                          <FiHeart size={14} />
                        </button>
                        <button type="button" aria-label="Quick view">
                          <FiZoomIn size={14} />
                        </button>
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>

          <button type="button" className="most-arrow right" onClick={next} aria-label="Next">
            <FiChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}