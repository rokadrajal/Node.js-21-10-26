import React from "react";
import { Row, Col, Button } from "react-bootstrap";
import {Link} from "react-router-dom";
import "./ui/Brand.css";

const BRANDS = [
  { id: 1, name: "Level Shoes", logo: "/images/brands/brand1.png" },
  { id: 2, name: "Geox", logo: "/images/brands/brand2.png" },
  { id: 3, name: "Sava", logo: "/images/brands/brand3.png" },
  { id: 4, name: "Boxfresh", logo: "/images/brands/brand4.png" },
  { id: 5, name: "Ahinsa Shoes", logo: "/images/brands/brand5.png" },
  { id: 6, name: "Converse", logo: "/images/brands/brand6.png" },
  { id: 7, name: "Lacoste", logo: "/images/brands/brand7.png" },
  { id: 8, name: "Jimmy Choo", logo: "/images/brands/brand8.png" },
  { id: 9, name: "Pleaser", logo: "/images/brands/brand9.png" },
  { id: 10, name: "Ellie", logo: "/images/brands/brand10.png" },
  { id: 11, name: "Clarks", logo: "/images/brands/brand11.png" },
  { id: 12, name: "New Balance", logo: "/images/brands/brand12.png" },
];

export default function Brand({ title = "SHOP BY BRAND", brands = BRANDS }) {
  return (
    <section className="brand-section">
      <div className="brand-wrap">
        <div className="brand-box">
          <h2 className="brand-heading">
            <span className="brand-dot" />
            <span>{title}</span>
            <span className="brand-dot" />
          </h2>

          <Row className="g-4 brand-grid">
            {brands.map((b) => (
              <Col key={b.id} xs={6} md={3}>
                <a href={`#brand-${b.id}`} className="brand-item" title={b.name}>
                  <img src={b.logo} alt={b.name} className="brand-logo" loading="lazy" />
                </a>
              </Col>
            ))}
          </Row>

          <div className="text-center">
            <Button as={Link} to="/catalog" className="brand-btn">
              SEE ALL BRANDS
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}