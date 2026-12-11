import React from "react";
import { Row, Col, Button } from "react-bootstrap";
import {Link} from "react-router-dom"
import { useEffect, useState } from "react";
import axios from "axios";
import "./ui/Category.css";

const CATEGORIES = [
  {
    id: 1,
    image: "/images/categories/category1.png",
    links: [
      "Clothing And Accessories",
      "Computers And Printers",
      "Food And Gift Baskets",
      "Furniture",
      "Gift Cards And Tickets",
      "Goods For Children",
      "Health And Beauty",
    ],
  },
  {
    id: 2,
    image: "/images/categories/category2.png",
    links: [
      "Home And Decor",
      "Jewelry",
      "Office Products",
      "Pet Supplies",
      "Sale",
      "Sport And Fitness",
      "Clothing And Accessories",
    ],
  },
  {
    id: 3,
    image: "/images/categories/category3.png",
    links: [
      "Computers And Printers",
      "Furniture",
      "Goods For Children",
      "Home And Decor",
      "Office Products",
      "Sale",
      "Sport And Fitness",
    ],
  },
  {
    id: 4,
    image: "/images/categories/category4.png",
    links: [
      "Food And Gift Baskets",
      "Furniture",
      "Gift Cards And Tickets",
      "Goods For Children",
      "Health And Beauty",
      "Home And Decor",
      "Jewelry",
    ],
  },
  {
    id: 5,
    image: "/images/categories/category5.png",
    links: [
      "Jewelry",
      "Office Products",
      "Pet Supplies",
      "Sale",
      "Sport And Fitness",
      "Clothing And Accessories",
      "Computers And Printers",
    ],
  },
  {
    id: 6,
    image: "/images/categories/category6.png",
    links: [
      "Sport And Fitness",
      "Pet Supplies",
      "Jewelry",
      "Health And Beauty",
      "Gift Cards And Tickets",
      "Food And Gift Baskets",
      "Clothing And Accessories",
    ],
  },
];

const toSlug = (text) => text.toLowerCase().replace(/\s+/g, "-");


export default function Category() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3000/all-products")
      .then((res) => {
        setProducts(res.data.Product || []);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  return (
    <section className="category-section">
      <div className="category-wrap">
        <Row className="g-4 g-xl-5">
          {CATEGORIES.map((cat) => {
            const firstCategory = cat.links[0];

            const firstProduct = products.find((p) => {
              const categoryName =
                typeof p.category === "object"
                  ? p.category?.categoryname
                  : p.category;

              return (
                toSlug(categoryName || "") ===
                toSlug(firstCategory)
              );
            });

            return (
              <Col key={cat.id} xs={12} md={6} xl={4}>
                <div className="category-card">
                  <a
                    href={`#${toSlug(firstCategory)}`}
                    className="category-img-link"
                  >
                    <img
                      src={firstProduct?.image || cat.image}
                      alt={firstCategory}
                      className="category-img"
                    />
                  </a>

                  <div className="category-body">
                    <ul className="category-list">
                      {cat.links.map((link, i) => (
                        <li key={link + i}>
                          <a href={`#${toSlug(link)}`}>
                            {link}
                          </a>
                        </li>
                      ))}
                    </ul>

                    <a href="#all" className="category-see-all">
                      See All
                    </a>
                  </div>
                </div>
              </Col>
            );
          })}
        </Row>

        <div className="text-center mt-5">
          <Button as={Link} to="/catalog" className="category-btn">
            SEE ALL CATEGORY
          </Button>
        </div>
      </div>
    </section>
  );
}
