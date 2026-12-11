import { Link, useLocation } from "react-router-dom";
import { FaTag } from "react-icons/fa";
import { useEffect, useState } from "react";
import axios from "axios";
import "../components/ui/Blog.css";


const toSlug = (text = "") =>
  String(text).toLowerCase().trim().replace(/\s+/g, "-");


const BLOG_CATEGORIES = [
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
].map((name, i) => ({
  id: i + 1,
  name,
  slug: toSlug(name),
  path: `/blog/${toSlug(name)}`,
}));
const BLOG_COMMENTS = [
  // { id: 1, author: "John", text: "Great article!", postSlug: "improve-your-business" },
];

// Sidebar: tags
const BLOG_TAGS = [
  "Accessories",
  "Clothing",
  "Computers",
  "Food",
  "Furniture",
  "Gift Baskets",
  "Health and Beauty",
  "Home and Decor",
  "Jewelry",
  "Office Products",
  "Pet Supplies",
  "Sport and Fitness",
].map((name, i) => ({ id: i + 1, name, path: `/blog?tag=${toSlug(name)}` }));

const BLOG_POSTS = [
  {
    id: 1,
    slug: "improve-your-business-and-save-your-time",
    title: "Improve your business and save your time for being what you want",
    image: "/images/Blogs/blog1.png",
    excerpt:
      "Thanks to an English entrepreneur Michael Aldrich who invented online shopping in 1979, you don’t necessarily have to do it. Now shopping online is easier than ever - you sit back, relax, pick the items you like and order them. Let’s see on which exactly products you can save your money: electronics, movies, books, furniture, auto & home improvement, pharmacy, crafts. Also you save on food, pet products, toys, games and party supplies. Apart from that, you can pay less...",
    date: "May 09, 2019",
    comments: 0,
  },
  {
    id: 2,
    slug: "we-are-glad-you-have-chosen-our-wholesale-store",
    title: "We are glad you have chosen our Wholesale Store to find everything you need",
    image: "/images/Blogs/blog2.png",
    excerpt:
      "What can be more convenient than having all the assortment of any-type-of-products in one place? When you don’t have to dash to different shops looking for a specific brand, whether it is a bathroom cleaner or an activity tracker. All-in-one-shop, this is a way to save your time and money. Although you must already have an objection to it: what about those hour-length lines when you’ve bought household stuff for 2 months in advance, saved money, but still waste time...",
    date: "May 09, 2019",
    comments: 2,
  },
  {
    id: 3,
    slug: "all-in-one-shop-save-your-time-and-money",
    title: "All-in-one-shop, this is a way to save your time and money",
    image: "/images/Blogs/blog3.png",
    excerpt:
      "Now shopping online is easier than ever - you sit back, relax, pick the items you like and order them What can be more convenient than having all the assortment of any-type-of-products in one place? When you don’t have to dash to different shops looking for a specific brand, whether it is a bathroom cleaner or an activity tracker. All-in-one-shop, this is a way to save your time and money. Although you must already have an objection to it: what...",
    date: "May 09, 2019",
    comments: 0,
  },
];

const money = (n) => `$${Number(n).toFixed(2)}`;


export default function Blog({ posts = BLOG_POSTS, title, data }) {

  const { pathname } = useLocation();

  const activeSlug = pathname
    .replace(/\/+$/, "")
    .split("/")[2];

  const isCategory = BLOG_CATEGORIES.some(
    (c) => c.slug === activeSlug
  );

  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3000/all-products")
      .then((response) => {
        setProducts(response.data.Product || []);
      })
      .catch((error) => console.log(error));
  }, []);

  const filteredProducts = products.filter((p) => {
    const categoryName =
      typeof p.category === "object"
        ? p.category?.categoryname
        : p.category;

    return toSlug(categoryName || "") === activeSlug;
  });

  return (
    <section className="blog-section">
      <div className="blog-wrap">
        <div className="blog-layout">
          <div className="blog-main">
            {isCategory ? (
              <>
                <h1 className="blog-cat-title">
                  {BLOG_CATEGORIES.find((c) => c.slug === activeSlug)?.name || "Blog"}
                </h1>

                {filteredProducts.length === 0 ? (
                  <p>There are no products in this category yet.</p>
                ) : (
                  <div className="blog-prod-grid">
                    {filteredProducts.map((p) => (
                      <div className="blog-prod" key={p._id}>
                        <Link to={`/products/${p._id}`} className="blog-prod-img">
                          <img src={p.image} alt={p.title} loading="lazy" />
                        </Link>
                        <h3 className="blog-prod-name" title={p.title}>
                          <Link to={`/products/${p._id}`}>{p.title}</Link>
                        </h3>
                        <p className="blog-prod-price">
                          {p.oldPrice && <span className="blog-prod-old">{money(p.oldPrice)}</span>}
                          {money(p.price)}
                          {p.maxPrice && <> – {money(p.maxPrice)}</>}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <>
                <h1 className="visually-hidden">Blog</h1>

                {posts.map((post) => (
                  <article className="blog-post" key={post.id}>
                    <div className="blog-img-link">
                      <img src={post.image} alt={post.title} className="blog-img" loading="lazy" />
                    </div>

                    <div className="blog-body">
                      <h2 className="blog-title" title={post.title}>
                        <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                      </h2>

                      <p className="blog-excerpt">{post.excerpt}</p>

                      <p className="blog-meta">
                        <span className="blog-date">{post.date}</span>
                        <Link to={`/blog/${post.slug}#comments`} className="blog-comments">
                          {post.comments} {post.comments === 1 ? "comment" : "comments"}
                        </Link>
                      </p>

                      <Link to={`/blog/${post.slug}`} className="blog-readmore">
                        REAM MORE
                      </Link>
                    </div>
                  </article>
                ))}
              </>
            )}
          </div>

          <aside className="blog-sidebar">
            <div className="blog-block">
              <h3 className="blog-side-title">Categories</h3>
              <ul className="blog-categories">
                {BLOG_CATEGORIES.map((c) => (
                  <li key={c.id}>
                    <Link to={c.path} className={isCategory && c.slug === activeSlug ? "active" : ""}>
                      {c.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="blog-block">
              <h3 className="blog-side-title">Blog comments</h3>
              {BLOG_COMMENTS.length > 0 && (
                <ul className="blog-latest-comments">
                  {BLOG_COMMENTS.map((c) => (
                    <li key={c.id}>
                      <strong>{c.author}</strong> on{" "}
                      <Link to={`/blog/${c.postSlug}`}>{c.text}</Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="blog-block">
              <h3 className="blog-side-title">Blog tags</h3>
              <div className="blog-tags">
                {BLOG_TAGS.map((t) => (
                  <Link to={t.path} className="blog-tag" key={t.id}>
                    <FaTag size={9} aria-hidden="true" />
                    {t.name}
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}