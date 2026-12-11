import React from "react";
import "./ui/Gift.css";


const GIFTS = {
  beauty: { title: "Beauty Must-Haves", image: "/images/Gifts/gift1.png", link: "#beauty" },
  summer: { title: "Trendy Summer", image: "/images/Gifts/gift2.png", link: "#summer" },
  electronics: {
    title: "Top Electronics Deals Picks",
    image: "/images/Gifts/gift3.png",
    link: "#electronics",
  },
  baby: { title: "50% Off Select Baby Clothing", image: "/images/Gifts/gift4.png", link: "#baby" },
};

function GiftCard({ item, className = "" }) {
  return (
    <a href={item.link} className={`gift-card ${className}`}>
      <img src={item.image} alt={item.title} className="gift-img" loading="lazy" />
      <span className="gift-label">{item.title}</span>
    </a>
  );
}

export default function Gift({ title = "FIND THE PERFECT GIFT" }) {
  return (
    <section className="gift-section">
      <div className="gift-wrap">
        <h2 className="gift-heading">
          <span className="gift-dot" />
          <span>{title}</span>
          <span className="gift-dot" />
        </h2>

        <div className="gift-grid">
          <div className="gift-left">
            <GiftCard item={GIFTS.beauty} className="gift-beauty" />
            <GiftCard item={GIFTS.summer} className="gift-summer" />
            <GiftCard item={GIFTS.electronics} className="gift-electronics" />
          </div>

          <a href={GIFTS.baby.link} className="gift-tall">
            <img src={GIFTS.baby.image} alt={GIFTS.baby.title} className="gift-tall-img" loading="lazy" />
            <span className="gift-tall-caption">{GIFTS.baby.title}</span>
          </a>
        </div>
      </div>
    </section>
  );
}