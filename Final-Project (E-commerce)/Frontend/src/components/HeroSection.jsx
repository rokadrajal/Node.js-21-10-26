import React, { useState, useEffect, useCallback } from "react";
import { Container, Button } from "react-bootstrap";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import "./ui/HeroSection.css";

const DEFAULT_IMAGES = [
  "/images/Slides/slide1.png",
  "/images/Slides/slide2.png",
  "/images/Slides/slide3.png",
  "/images/Slides/slide4.png",
  "/images/Slides/slide5.png",
  "/images/Slides/slide6.png",
  
];

export default function HeroSection({
  images = DEFAULT_IMAGES,
  autoPlay = true,
  interval = 4000,
}) {
  const [index, setIndex] = useState(0);
  const total = images.length;

  const next = useCallback(() => setIndex((i) => (i + 1) % total), [total]);
  const prev = useCallback(() => setIndex((i) => (i - 1 + total) % total), [total]);

  useEffect(() => {
    if (!autoPlay || total < 2) return;
    const timer = setInterval(next, interval);
    return () => clearInterval(timer);
  }, [autoPlay, interval, next, total]);

  return (
    <div className="hero-wrap">
    <section className="hero">
      <div className="hero-images" aria-live="polite">
        {images.map((src, i) => (
          <img
            key={src + i}
            src={src}
            alt={`Slide ${i + 1}`}
            className={`hero-img ${i === index ? "is-active" : ""}`}
          />
        ))}
      </div>

      <Container className="hero-content">
        <h1 className="hero-title">
          We Ship Over 45 Million Products Worldwide
        </h1>
        <Button href="#shop" className="hero-btn">
          Shop Now
        </Button>
      </Container>

      <div className="hero-arrows">
        <button type="button" onClick={prev} aria-label="Previous slide">
          <FiChevronLeft size={18} />
        </button>
        <button type="button" onClick={next} aria-label="Next slide">
          <FiChevronRight size={18} />
        </button>
      </div>
    </section>
    </div>
  );
}