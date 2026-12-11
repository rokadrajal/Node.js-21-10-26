import { useState } from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import "./ui/Footer.css";

const COLUMNS = [
  {
    title: "Categories",
    links: [
      "Clothing and Accessories",
      "Computers and Printers",
      "Food and Gift Baskets",
      "Furniture",
      "Gift Cards and Tickets",
      "Goods for Children",
      "Health and Beauty",
      "Home and Decor",
      "Jewelry",
      "Office Products",
      "Pet Supplies",
      "Sale",
      "Sport and Fitness",
    ],
  },
  {
    title: "Information",
    links: ["About Us", "Catalog", "Contact Us", "Collections", "Privacy Policy", "Blog"],
  },
  {
    title: "My Account",
    links: ["My Account", "Log in", "My Addresses", "My Orders", "Password", "Contact Us", "Latest News"],
  },
];

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    console.log("Subscribe:", email);
    setEmail("");
  };

  return (
    <footer className="site-footer">
      <div className="footer-wrap">
        <div className="subscribe-band">
          <Row className="align-items-center g-3">
            <Col lg={5} className="text-lg-center">
              <p className="subscribe-text mb-0">
                Subscribe to our emails for coupons, deals and more
              </p>
            </Col>
            <Col lg={7}>
              <Form onSubmit={handleSubscribe} className="d-flex subscribe-form">
                <Form.Control
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="subscribe-input"
                />
                <Button type="submit" className="subscribe-btn">
                  Subscribe
                </Button>
              </Form>
            </Col>
          </Row>
        </div>

        <Row className="footer-links gy-4">
          <Col md={6} lg={3}>
            <h5 className="footer-title">About Our Company</h5>
            <p className="footer-about">
              What can be more convenient than having all the assortment of
              any-type-of-products in one place? When you don’t have to dash to
              different shops looking for a specific brand, whether it is a
              bathroom cleaner or an activity tracker. All-in-one-shop, this is
              a way to save your time and money.
            </p>
          </Col>

          {COLUMNS.map((col) => (
            <Col key={col.title} md={6} lg={3}>
              <h5 className="footer-title">{col.title}</h5>
              <ul className="footer-list">
                {col.links.map((link, i) => (
                  <li key={link + i}>
                    <Link
                      to={
                        col.title === "Categories"
                          ? `/collections/${link.toLowerCase().trim().replace(/\s+/g, "-")}`
                          : link === "About Us"
                            ? "/aboutUs"
                            : link === "Catalog"
                              ? "/catalog"
                              : link === "Collections"
                                ? "/collections"
                                : link === "Blog"
                                  ? "/blog"
                                  : link === "My Account" || link === "Log in"
                                    ? "/account"
                                    : "/"
                      }
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </Col>
          ))}
        </Row>

        <div className="footer-bottom">© 2026 Dream Collection. All Rights Reserved.</div>
      </div>
    </footer>
  );
}