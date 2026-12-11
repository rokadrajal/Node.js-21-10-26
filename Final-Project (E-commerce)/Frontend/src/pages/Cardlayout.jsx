import { useState, useMemo, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaThLarge, FaList } from "react-icons/fa";
import axios from "axios";
import "../components/ui/Cardlayout.css";
import "../components/ui/Collection.css";

const SIZES = ["L", "XL", "XXL"];
const COLORS = [
  { name: "Black", hex: "#000000" },
  { name: "Red", hex: "#d9534f" },
  { name: "Green", hex: "#2e9b2e" },
  { name: "Beige", hex: "#eadfc8" },
  { name: "Blue", hex: "#3f51d9" },
];


const SIDEBAR_BANNER = {
  image: "/images/newCollection.png",
  alt: "New collection of fashion clothes",
  to: "clothing-and-accessories",
};

const money = (n) => `$${Number(n).toFixed(2)}`;


function Price({ p }) {
  return (
    <p className="cd-price">
      {p.oldPrice && <span className="cd-old">{money(p.oldPrice)}</span>}
      {money(p.price)}
      {p.maxPrice && <> – {money(p.maxPrice)}</>}
    </p>
  );
}

const toSlug = (text = "") => {
  return String(text)
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-");
};


export default function Cardlayout({
  data = [],
  basePath = "/collections",
  rootTitle = "COLLECTIONS",
  title = "products"
}) {

  const API = "http://localhost:3000/all-products";
  const CATEGORY_API = "http://localhost:3000/all/category";
  const [categoryData, setCategoryData] = useState([]);
  const [alldata, setalldata] = useState([]);

  useEffect(() => {
    async function userData() {
      try {
        const [productResponse, categoryResponse] = await Promise.all([
          axios.get(API),
          axios.get(CATEGORY_API),
        ]);

        setalldata(productResponse.data.Product || []);
        setCategoryData(categoryResponse.data.category || []);

      } catch (error) {
        console.log(error);
      }
    }

    userData();
  }, []);



  const location = useLocation();

  const slug = location.pathname
    .replace(/\/+$/, "")
    .slice(basePath.length)
    .replace(/^\/+/, "");


  const current = categoryData.find(
    (c) => toSlug(c.categoryname) === slug
  );

  const [view, setView] = useState("grid");
  const [sort, setSort] = useState("featured");
  const [perPage, setPerPage] = useState(9);
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(null);
  const [color, setColor] = useState(null);

  useEffect(() => {
    setPage(1);
  }, [slug, perPage, sort, size, color]);


  const items = useMemo(() => {
    let list = alldata.filter((p) => {
      const categoryName =
        typeof p.category === "object"
          ? p.category?.categoryname
          : p.category;

      if (!categoryName || !slug) return false;

      return toSlug(categoryName) === slug;
    });

    if (size) {
      list = list.filter(
        (p) => !p.sizes || p.sizes.includes(size)
      );
    }

    if (color) {
      list = list.filter(
        (p) => !p.colors || p.colors.includes(color)
      );
    }

    if (sort === "price-asc") {
      list.sort((a, b) => a.price - b.price);
    }

    if (sort === "price-desc") {
      list.sort((a, b) => b.price - a.price);
    }

    if (sort === "title") {
      list.sort((a, b) => a.title.localeCompare(b.title));
    }

    return list;
  }, [alldata, slug, sort, size, color]);

  const total = items.length;
  const totalPages = Math.max(Math.ceil(total / perPage), 1);
  const start = (page - 1) * perPage;
  const visible = items.slice(start, start + perPage);
  const from = total === 0 ? 0 : start + 1;
  const to = start + visible.length;

  const sideProducts = alldata.slice(0, 3);

  return (
    <main className="cd-page cd-wrap">
      <div className="cd-layout">
        <aside className="cd-sidebar">
          <h2 className="cd-sidebar-title">COLLECTIONS</h2>
          <ul className="list-unstyled">
            {categoryData.map((c) => {
              const categorySlug = toSlug(c.categoryname);

              return (
                <li key={c._id}>
                  <Link
                    to={`${basePath}/${categorySlug}`}
                    className={categorySlug === slug ? "active" : ""}
                  >
                    {c.categoryname}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="cd-side-block">
            <h2 className="cd-sidebar-title">SIZE</h2>
            <div className="cd-sizes">
              {SIZES.map((s) => (
                <button
                  key={s}
                  type="button"
                  className={`cd-size ${size === s ? "active" : ""}`}
                  onClick={() => setSize(size === s ? null : s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="cd-side-block">
            <h2 className="cd-sidebar-title">COLOR</h2>
            <div className="cd-colors">
              {COLORS.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  className={`cd-color ${color === c.name ? "active" : ""}`}
                  style={{ background: c.hex }}
                  title={c.name}
                  aria-label={c.name}
                  onClick={() => setColor(color === c.name ? null : c.name)}
                />
              ))}
            </div>
          </div>

          <div className="cd-side-block">
            <Link to={`${basePath}/${SIDEBAR_BANNER.to}`} className="cd-banner">
              <img src={SIDEBAR_BANNER.image} alt={SIDEBAR_BANNER.alt} loading="lazy" />
              <h3>New collection of fashion clothes</h3>
            </Link>
          </div>

          {sideProducts.length > 0 && (
            <div className="cd-side-block">
              <h2 className="cd-sidebar-title">PRODUCTS</h2>
              <div className="cd-side-products">
                {sideProducts.map((p) => (
                  <div className="cd-side-item" key={p._id}>
                    <Link to={`/products/${p._id}`} className="cd-side-thumb">
                      <img src={p.image} alt={p.title} loading="lazy" />
                    </Link>

                    <div className="cd-side-info">
                      <Link to={`/products/${p._id}`} className="cd-side-name" title={p.title}>
                        {p.title}
                      </Link>
                      <p className="cd-side-price">
                        <span className="cd-side-now">{money(p.price)}</span>
                        {p.oldPrice && <span className="cd-side-old">{money(p.oldPrice)}</span>}
                      </p>
                      <Link to={`/products/${p._id}`} className="cd-view">
                        VIEW
                      </Link>
                    </div>
                  </div>

                ))}
              </div>
            </div>
          )}
        </aside>

        <section className="cd-main">
          <h1 className="cd-title">
            {current?.categoryname
              ? current.categoryname.toUpperCase()
              : rootTitle}
          </h1>

          {!current && (
            <div className="collections-grid">
              {categoryData.map((c) => {
                const slug = toSlug(c.categoryname);

                const firstProduct = alldata.find((p) => {
                  const categoryName =
                    typeof p.category === "object"
                      ? p.category?.categoryname
                      : p.category;

                  return toSlug(categoryName || "") === slug;
                });

                const count = alldata.filter((p) => {
                  const categoryName =
                    typeof p.category === "object"
                      ? p.category?.categoryname
                      : p.category;

                  return toSlug(categoryName || "") === slug;
                }).length;

                return (
                  <Link
                    key={c._id}
                    to={`${basePath}/${slug}`}
                    className="collection-card"
                  >
                    <div className="collection-img-box">
                      <img
                        src={firstProduct?.image || c.img}
                        alt={c.categoryname}
                        className="collection-img"
                        loading="lazy"
                      />
                    </div>

                    <h2 className="collection-name">
                      {c.categoryname}
                    </h2>

                    <p className="collection-count">
                      {count} {count === 1 ? "product" : "products"}
                    </p>
                  </Link>
                );
              })}
            </div>
          )}

          {current && (
            <>
              <div className="cd-toolbar d-flex flex-wrap align-items-center justify-content-between">
                <div className="d-flex align-items-center gap-3">
                  <button
                    type="button"
                    className={`view-btn ${view === "grid" ? "active" : ""}`}
                    onClick={() => setView("grid")}
                    aria-label="Grid view"
                  >
                    <FaThLarge />
                  </button>
                  <button
                    type="button"
                    className={`view-btn ${view === "list" ? "active" : ""}`}
                    onClick={() => setView("list")}
                    aria-label="List view"
                  >
                    <FaList />
                  </button>

                  <label className="cd-label ms-2">Sort by:</label>
                  <select
                    className="cd-select"
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                  >
                    <option value="featured">Featured</option>
                    <option value="price-asc">Price, low to high</option>
                    <option value="price-desc">Price, high to low</option>
                    <option value="title">Alphabetically, A-Z</option>
                  </select>
                </div>

                <div className="d-flex align-items-center gap-3">
                  <span className="cd-label">{total} items</span>
                  <label className="cd-label">Show:</label>
                  <select
                    className="cd-select cd-select-sm"
                    value={perPage}
                    onChange={(e) => setPerPage(Number(e.target.value))}
                  >
                    <option value={9}>9</option>
                    <option value={12}>12</option>
                    <option value={18}>18</option>
                  </select>
                </div>
              </div>

              {visible.length === 0 ? (
                <p className="text-center py-5">Aa collection ma haju koi product nathi.</p>
              ) : (
                <div className="row g-4">
                  {visible.map((p) => (
                    <div
                      key={p._id}
                      className={view === "grid" ? "col-12 col-sm-6 col-xl-4" : "col-12"}
                    >
                      <div className={`cd-card ${view === "list" ? "list" : ""}`}>
                        <Link to={`/products/${p._id}`} className="cd-img">
                          <img src={p.image} alt={p.title} />
                        </Link>

                        <div className="cd-info">
                          <h3 className="cd-name" title={p.title}>
                            <Link to={`/products/${p._id}`}>{p.title}</Link>
                          </h3>
                          <Price p={p} />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {total > 0 && (
                <div className="cd-pagination">
                  <span className="cd-page-text">
                    {from} – {to} product(s) of {total}
                  </span>

                  {totalPages > 1 && (
                    <nav className="cd-pages" aria-label="Pagination">
                      {page > 1 && (
                        <button type="button" onClick={() => setPage(page - 1)}>
                          ‹ Previous
                        </button>
                      )}
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                        <button
                          key={n}
                          type="button"
                          className={n === page ? "active" : ""}
                          onClick={() => setPage(n)}
                        >
                          {n}
                        </button>
                      ))}
                      {page < totalPages && (
                        <button type="button" onClick={() => setPage(page + 1)}>
                          Next ›
                        </button>
                      )}
                    </nav>
                  )}
                </div>
              )}
            </>
          )}
        </section>
      </div>
    </main>
  );
}