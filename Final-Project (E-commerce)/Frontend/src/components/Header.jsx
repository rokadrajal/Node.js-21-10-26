import React, { useState } from "react";
import { Container, Row, Col, Form, Button, Nav, Dropdown } from "react-bootstrap";
import { FaUser, FaHeart, FaShoppingCart } from "react-icons/fa";
import { FiChevronDown, FiMenu, FiX } from "react-icons/fi";
import { Link, NavLink } from "react-router-dom";
import "./ui/Header.css";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Collection", to: "/collections" },
  { label: "Catalog", to: "/catalog" },
  { label: "Sale", to: "/sale" },
  { label: "Blog", to: "/blog" },
  { label: "About Us", to: "/aboutUs" },
];
const CURRENCIES = ["USD", "EUR", "GBP", "INR"];

export default function Header({ cartCount = 0 }) {
  const [active, setActive] = useState("Home");
  const [currency, setCurrency] = useState("USD");
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    console.log("Search:", query);
  };

  return (
    <header className="site-header bg-white">
      
      <div className="top-bar">
        <Container fluid className="px-4 px-lg-5">
          <div className="d-flex justify-content-between align-items-center py-2 border-bottom">
            <span className="top-text">Order online or call us (1800) 000 8888</span>

            <div className="top-right d-flex align-items-center gap-4">
              <Link to="/account" className="top-link" aria-label="Account">
                <FaUser size={12} />
              </Link>
              <a href="#wishlist" className="top-link d-flex align-items-center gap-1">
                <FaHeart size={13} />
                <span>Wishlist</span>
              </a>

              <Dropdown onSelect={(c) => setCurrency(c)}>
                <Dropdown.Toggle as="button" className="currency-toggle">
                  {currency} <FiChevronDown size={14} />
                </Dropdown.Toggle>
                <Dropdown.Menu>
                  {CURRENCIES.map((c) => (
                    <Dropdown.Item key={c} eventKey={c}>
                      {c}
                    </Dropdown.Item>
                  ))}
                </Dropdown.Menu>
              </Dropdown>
            </div>
          </div>
        </Container>
      </div>

      
      <Container fluid className="py-3 px-4 px-lg-5">
        <Row className="align-items-center g-3">
         
          <Col xs="auto" className="d-lg-none">
            <button
              type="button"
              className="menu-toggle"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </Col>

          <Col xs="auto">
            <a href="/" className="logo" aria-label="Home">
              <span className="logo-ring" />
            </a>
          </Col>

          
          <Col xs={12} md className="order-3 order-md-0">
            <Form onSubmit={handleSearch} className="d-flex search-form">
              <Form.Control
                type="search"
                placeholder="Search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="search-input"
              />
              <Button type="submit" className="search-btn">
                Search
              </Button>
            </Form>
          </Col>

          <Col xs="auto" className="ms-auto ms-md-0">
            <a href="#cart" className="cart-link d-flex align-items-center gap-2">
              <FaShoppingCart size={16} />
              <strong className="cart-label">My Cart:</strong>
              <span className="cart-count">
                {cartCount}
                <span className="cart-items"> item(s)</span>
              </span>
            </a>
          </Col>
        </Row>
      </Container>

     
      <Container fluid className="px-4 px-lg-5">
        <Nav className={`main-nav justify-content-between py-3 ${menuOpen ? "open" : ""}`}>
          {NAV_LINKS.map((link) => (
            <Nav.Link
              key={link.label}
              as={NavLink}
              to={link.to}
              end={link.to === "/"}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Nav.Link>
          ))}
        </Nav>
      </Container>
    </header>
  );
}