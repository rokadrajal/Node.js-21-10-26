import React, { useState, useEffect } from "react";
import { FiChevronLeft, FiChevronRight, FiHeart, FiZoomIn } from "react-icons/fi";
import { FaShoppingCart } from "react-icons/fa";
import "./ui/TodayDeal.css";

// Replace image paths with your own (public/images/...)
const PRODUCTS = [
  {
    id: 1,
    title: "Air Jordan Baby infant 3Pcs sets bodysuit layette",
    image: "/images/deals/deal1.png",
    price: 40,
    oldPrice: 219,
  },
  {
    id: 2,
    title: "5 Piece 5.5 9.75 Inches Nesting Mixing Bowl Set",
    image: "/images/deals/deal2.png",
    price: 10,
    maxPrice: 14,
  },
  {
    id: 3,
    title: "Alexander McQueen 344023BUK0O 2305",
    image: "/images/deals/deal3.png",
    price: 299,
  },
  {
    id: 4,
    title: "Alka seltzer Original Effervescent Tablets 72 Count",
    image: "/images/deals/deal4.png",
    price: 6,
    maxPrice: 9,
  },
  {
    id: 5,
    title: "Anne Klein Women's Cap Sleeve Asymmetrical Neck Ruffle Dress",
    image: "/images/deals/deal5.png",
    price: 129,
  },
  {
    id: 6,
    title: "Antica Formula Carpano Vermouth 1L",
    image: "/images/deals/deal6.png",
    price: 14,
  },
];

const money = (n) => `$${n.toFixed(2)}`;

// How many cards are visible at the current screen width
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

function PriceLine({ p }) {
  return (
    <p className="deal-price">
      {p.oldPrice && <span className="deal-old">{money(p.oldPrice)}</span>}
      {money(p.price)}
      {p.maxPrice && <> – {money(p.maxPrice)}</>}
    </p>
  );
}

export default function TodayDeal({ title = "Today's Deals", products = PRODUCTS }) {
  const visible = useVisibleCount();
  const maxIndex = Math.max(0, products.length - visible);
  const [index, setIndex] = useState(0);

  // keep index valid when screen size changes
  useEffect(() => {
    setIndex((i) => Math.min(i, maxIndex));
  }, [maxIndex]);

  const prev = () => setIndex((i) => (i <= 0 ? maxIndex : i - 1));
  const next = () => setIndex((i) => (i >= maxIndex ? 0 : i + 1));

  return (
    <section className="deals-section">
      <div className="deals-wrap">
        <h2 className="deals-heading">
          <span className="deals-dot" />
          <span>{title}</span>
          <span className="deals-dot" />
        </h2>

        <div className="deals-slider">
          <button type="button" className="deals-arrow left" onClick={prev} aria-label="Previous">
            <FiChevronLeft size={18} />
          </button>

          <div className="deals-viewport">
            <div
              className="deals-track"
              style={{ transform: `translateX(-${(index * 100) / visible}%)` }}
            >
              {products.map((p) => (
                <div className="deals-item" style={{ flex: `0 0 ${100 / visible}%` }} key={p.id}>
                  <article className="deal-card">
                    <a href={`#product-${p.id}`} className="deal-img-box">
                      <img src={p.image} alt={p.title} className="deal-img" />
                    </a>

                    <h3 className="deal-title" title={p.title}>
                      <a href={`#product-${p.id}`}>{p.title}</a>
                    </h3>

                    <PriceLine p={p} />

                    <div className="deal-actions">
                      <button type="button" className="deal-cart">
                        <FaShoppingCart size={14} />
                        Add to cart
                      </button>
                      <div className="deal-icons">
                        <button type="button" aria-label="Add to wishlist">
                          <FiHeart size={16} />
                        </button>
                        <button type="button" aria-label="Quick view">
                          <FiZoomIn size={16} />
                        </button>
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>

          <button type="button" className="deals-arrow right" onClick={next} aria-label="Next">
            <FiChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}