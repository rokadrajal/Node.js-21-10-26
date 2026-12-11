import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { FaHeart, FaFacebookF, FaTwitter, FaGooglePlusG, FaPinterestP } from "react-icons/fa";
import axios from "axios";
import "../components/ui/ProductDetail.css";

const money = (n) => `$${Number(n).toFixed(2)}`;


export default function ProductDetail() {
    const { id } = useParams();

    const [products, setProducts] = useState([]);
    const [product, setProduct] = useState(null);

    const [active, setActive] = useState(0);
    const [qty, setQty] = useState(1);
    const [tab, setTab] = useState("description");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);

        axios.get("http://localhost:3000/all-products")
            .then((res) => {
                const allProducts = res.data.Product || [];
                setProducts(allProducts);

                const selectedProduct = allProducts.find(
                    (p) => String(p._id) === String(id)
                );

                setProduct(selectedProduct || null);
            })
            .catch((error) => console.log(error))
            .finally(() => setLoading(false));

        setActive(0);
        setQty(1);
        setTab("description");
        window.scrollTo(0, 0);
    }, [id]);

    if (loading) {
        return <p>Loading product...</p>;
    }

    if (!product) {
        return (
            <main className="pd-page">
                <p>
                    Product not found.
                    <Link to="/catalog"> Go to Catalog</Link>
                </p>
            </main>
        );
    }

    const images = product.images?.length
        ? product.images
        : [product.image];

    const related = products
        .filter((p) => {
            const category1 =
                typeof p.category === "object"
                    ? p.category?.categoryname
                    : p.category;

            const category2 =
                typeof product.category === "object"
                    ? product.category?.categoryname
                    : product.category;

            return (
                String(category1 || "").toLowerCase().trim() ===
                String(category2 || "").toLowerCase().trim() &&
                String(p._id) !== String(product._id)
            );
        })
        .slice(0, 4);

    return (
        <main className="pd-page">
            <div className="pd-top">
                <div className="pd-gallery">
                    <div className="pd-thumbs">
                        {images.map((img, i) => (
                            <button
                                key={i}
                                type="button"
                                className={`pd-thumb ${i === active ? "active" : ""}`}
                                onClick={() => setActive(i)}
                            >
                                <img src={img} alt={`${product.title} ${i + 1}`} />
                            </button>
                        ))}
                    </div>
                    <div className="pd-main-img">
                        <img src={images[active]} alt={product.title} />
                    </div>
                </div>

                <div className="pd-info">
                    <h1 className="pd-title">{product.title}</h1>
                    <p><b>Availability:</b> <span className="pd-green">{product.stock ?? 98} items</span></p>
                    <p><b>SKU:</b> {product.sku || "—"}</p>
                    <p><b>Product type:</b> {product.type || "—"}</p>
                    <p><b>Vendor:</b> {product.vendor || "—"}</p>

                    <div className="pd-price-row">
                        <span className="pd-price">
                            {product.oldPrice && <s className="pd-old">{money(product.oldPrice)}</s>}
                            {money(product.price)}
                            {product.maxPrice && <> – {money(product.maxPrice)}</>}
                        </span>
                        <span className="pd-qty-label">Quantity:</span>
                        <div className="pd-qty">
                            <button type="button" onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
                            <span>{qty}</span>
                            <button type="button" onClick={() => setQty(qty + 1)}>+</button>
                        </div>
                    </div>

                    <div className="pd-actions">
                        <button type="button" className="pd-cart">ADD TO CART</button>
                        <button type="button" className="pd-wish"><FaHeart /> Add to the wishlist</button>
                    </div>

                    <div className="pd-social">
                        <a href="#!"><FaFacebookF /></a>
                        <a href="#!"><FaTwitter /></a>
                        <a href="#!"><FaGooglePlusG /></a>
                        <a href="#!"><FaPinterestP /></a>
                    </div>
                </div>
            </div>

            <div className="pd-tabs">
                <button className={tab === "description" ? "active" : ""} onClick={() => setTab("description")}>
                    DESCRIPTION
                </button>
                <button className={tab === "delivery" ? "active" : ""} onClick={() => setTab("delivery")}>
                    DELIVERY
                </button>
            </div>
            <div className="pd-tab-body">
                {tab === "description" ? (
                    product.description ? (
                        <p>{product.description}</p>
                    ) : (
                        <div className="pd-desc">
                            <h2>You have made the right choice</h2>
                            <p>
                                What can be more convenient than having all the assortment of any-type-of-products in
                                one place? When you don’t have to dash to different shops looking for a specific brand,
                                whether it is a bathroom cleaner or an activity tracker. All-in-one-shop, this is a way
                                to save your time and money. Although you must already have an objection to it: what
                                about those hour-length lines when you’ve bought household stuff for 2 months in
                                advance, saved money, but still waste time standing in a queue?
                            </p>
                            <p>
                                Thanks to an English entrepreneur Michael Aldrich who invented online shopping in 1979,
                                you don’t necessarily have to do it. Now shopping online is easier than ever - you sit
                                back, relax, pick the items you like and order them.
                            </p>

                            <h2>
                                Let’s see on which exactly products you can save your money: electronics, movies,
                                books, furniture, auto &amp; home improvement, pharmacy, crafts
                            </h2>
                            <p>
                                Also you save on food, pet products, toys, games and party supplies. Apart from that,
                                you can pay less than usual for beauty items, sports clothing and equipment, office
                                stuff and... the list is almost endless. In all this rich variety of choice of
                                thousands items there is, however, an easy navigation so you get the best search
                                experience. Retailer stores is the best solution for small shops, so if you are an
                                owner of a shop like that - retailer stores must be the places you visit a lot.
                            </p>
                            <ul>
                                <li>Unique combination of fair price</li>
                                <li>Just take a look at our assortment</li>
                                <li>All-in-one-shop, this is a way to save your time and money</li>
                            </ul>

                            <h2>
                                Now shopping online is easier than ever - you sit back, relax, pick the items you like
                                and order them
                            </h2>
                            <p>We have foreseen all your needs.</p>
                            <blockquote>Improve your business and save your time for being with your family.</blockquote>
                            <p>We also give you a money-back guarantee within 14 days.</p>
                        </div>
                    )
                ) : (
                    <p>{product.delivery || "Delivery in 3-5 working days. We also give you a money-back guarantee within 14 days."}</p>
                )}
            </div>

            <h2 className="pd-related-title">YOU MAY ALSO BE INTERESTED IN FOLLOWING PRODUCT</h2>
            <div className="pd-related">
                {related.map((p) => (
                    <div className="pd-rel-card" key={p._id}>
                        <Link to={`/products/${p._id}`} className="pd-rel-img">
                            <img src={p.image} alt={p.title} loading="lazy" />
                        </Link>

                        <Link to={`/products/${p._id}`} className="pd-rel-name">
                            {p.title}
                        </Link>

                        <p>
                            {money(p.price)}
                            {p.maxPrice && <> – {money(p.maxPrice)}</>}
                        </p>
                    </div>
                ))}
            </div>
        </main>
    );
}