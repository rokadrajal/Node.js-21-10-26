
import React, { useState, useEffect } from "react";
import axios from "axios";
import "../components/ui/Collection.css";
import { Link } from "react-router-dom";

const toSlug = (text) =>
  text.toLowerCase().replace(/\s+/g, "-");

export default function Collection({
  title = "Collections",
  basePath = "/collections",
}) {
  const [Collections, setCollections] = useState([]);

  const API = "http://localhost:3000/all/category";

  useEffect(() => {
    async function userData() {
      try {
        const response = await axios.get(API);

        if (response.status === 200) {
          setCollections(response.data.category);
        }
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
                  src={c.img}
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
