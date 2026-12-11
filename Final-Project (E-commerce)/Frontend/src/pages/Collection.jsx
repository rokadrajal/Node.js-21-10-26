import { useState, useEffect } from "react";
import axios from "axios";
import "../components/ui/Collection.css";
import { Link } from "react-router-dom";

const toSlug = (text = "") =>
  String(text).toLowerCase().trim().replace(/\s+/g, "-");

export default function Collection({
  title = "Collections",
  basePath = "/collections",
}) {
  const [Collections, setCollections] = useState([]);

  useEffect(() => {
    async function userData() {
      try {
        const [categoryResponse, productResponse] = await Promise.all([
          axios.get("http://localhost:3000/all/category"),
          axios.get("http://localhost:3000/all-products"),
        ]);

        const categories = categoryResponse.data.category || [];
        const products = productResponse.data.Product || [];

        const updatedCategories = categories.map((c) => {
          const product = products.find((p) => {
            const categoryName =
              typeof p.category === "object"
                ? p.category?.categoryname
                : p.category;

            return toSlug(categoryName || "") === toSlug(c.categoryname || "");
          });

          return {
            ...c,
            displayImage: product?.image || c.img,
          };
        });

        setCollections(updatedCategories);

      } catch (error) {
        console.log(error);
      }
    }

    userData();
  }, []);

  return (
    <section className="collections-section">
      <div className="collections-wrap">
        <h1 className="collections-heading">{title}</h1>

        <div className="collections-grid">
          {Collections.map((c) => (
            <Link
              key={c._id}
              to={`${basePath}/${toSlug(c.categoryname)}`}
              className="collection-card"
            >
              <div className="collection-img-box">
                <img
                  src={c.displayImage}
                  alt={c.categoryname}
                  className="collection-img"
                  loading="lazy"
                />
              </div>

              <h2 className="collection-name">
                {c.categoryname}
              </h2>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
