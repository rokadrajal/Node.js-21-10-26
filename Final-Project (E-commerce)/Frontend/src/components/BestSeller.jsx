import { useState, useEffect } from "react";
import { FiChevronLeft, FiChevronRight, FiHeart, FiZoomIn } from "react-icons/fi";
import { FaShoppingCart, FaTruck } from "react-icons/fa";
import "./ui/BestSeller.css";

const PRODUCTS = [
  {
    id: 1,
    title: "Burt's Bees Baby Bee Getting Started Gift Set",
    image: "/images/BestSellers/bestSeller1.png",
    price: 12,
    action: "Add to cart",
  },
  {
    id: 2,
    title: "Celtic Cross iPhone 6 Case Eco Friendly Bamboo Wood Case",
    image: "/images/BestSellers/bestSeller2.png",
    price: 22,
    action: "Add to cart",
  },
  {
    id: 3,
    title: "Chef'n Buttercup Butter Maker",
    image: "/images/BestSellers/bestSeller3.png",
    price: 12,
    maxPrice: 14,
    action: "Choose variant",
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
    title: "Douwe Egberts Excellent Aroma Whole Beans Coffee 17.6 Ounce Package",
    image: "/images/BestSellers/bestSeller5.png",
    price: 31,
    action: "Add to cart",
  },
  {
    id: 6,
    title: "Golden State Fruit California Fruit Gift Box",
    image: "/images/BestSellers/bestSeller6.png",
    price: 45,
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

export default function BestSellers({
  title = "Best Sellers in Sport Shoes Category",
  products = PRODUCTS,
}) {
  const visible = useVisibleCount();
  const maxIndex = Math.max(0, products.length - visible);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    setIndex((i) => Math.min(i, maxIndex));
  }, [maxIndex]);

  const prev = () => setIndex((i) => (i <= 0 ? maxIndex : i - 1));
  const next = () => setIndex((i) => (i >= maxIndex ? 0 : i + 1));

  return (
    <section className="best-section">
      <div className="best-wrap">
        <h2 className="best-heading">
          <span className="best-dot" />
          <span>{title}</span>
          <span className="best-dot" />
        </h2>

        <div className="best-slider">
          <button type="button" className="best-arrow left" onClick={prev} aria-label="Previous">
            <FiChevronLeft size={18} />
          </button>

          <div className="best-viewport">
            <div
              className="best-track"
              style={{ transform: `translateX(-${(index * 100) / visible}%)` }}
            >
              {products.map((p) => (
                <div className="best-item" style={{ flex: `0 0 ${100 / visible}%` }} key={p.id}>
                  <article className="best-card">
                    <a href={`#product-${p.id}`} className="best-img-box">
                      <img src={p.image} alt={p.title} className="best-img" loading="lazy" />
                    </a>

                    <h3 className="best-title">
                      <a href={`#product-${p.id}`}>{p.title}</a>
                    </h3>

                    <p className="best-price">
                      {p.oldPrice && <span className="best-old">{money(p.oldPrice)}</span>}
                      {money(p.price)}
                      {p.maxPrice && <> – {money(p.maxPrice)}</>}
                    </p>

                    <div className="best-actions">
                      <button type="button" className="best-cart">
                        <FaShoppingCart size={13} />
                        {p.action}
                      </button>
                      <div className="best-icons">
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

          <button type="button" className="best-arrow right" onClick={next} aria-label="Next">
            <FiChevronRight size={18} />
          </button>
        </div>

        <div className="promo-row">
          <a href="#delivery" className="promo promo-delivery">
            <div className="promo-text">
              <h3>Free 2-Day Delivery On Millions Of Items</h3>
              <p>On orders of $35 or more</p>
            </div>
            <img
              src="/images/promo-delivery.png"
              alt=""
              className="promo-img"
              loading="lazy"
            />
          </a>

          <a href="#pickup" className="promo promo-pickup">
            <div className="promo-text">
              <h3>Fast Store Pickup.</h3>
              <p>Ready in one hour.</p>
            </div>
            <FaTruck className="promo-icon" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}