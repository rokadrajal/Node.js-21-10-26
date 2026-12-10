import { useState, useMemo } from "react";
import { Container, Row, Col, Form, Button, Alert, InputGroup } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FaCheckCircle } from "react-icons/fa";
import { useEffect } from "react";
import axios from "axios";

const collections = [
  { slug: "clothing-and-accessories", title: "Clothing and Accessories" },
  { slug: "computers-and-printers", title: "Computers and Printers" },
  { slug: "food-and-gift-baskets", title: "Food and Gift Baskets" },
  { slug: "furniture", title: "Furniture" },
  { slug: "gift-cards-and-tickets", title: "Gift Cards and Tickets" },
  { slug: "goods-for-children", title: "Goods for Children" },
  { slug: "health-and-beauty", title: "Health and Beauty" },
  { slug: "home-and-decor", title: "Home and Decor" },
  { slug: "jewelry", title: "Jewelry" },
  { slug: "office-products", title: "Office Products" },
  { slug: "pet-supplies", title: "Pet Supplies" },
  { slug: "sale", title: "Sale" },
  { slug: "sport-and-fitness", title: "Sport and Fitness" },
];

const MAX_IMAGE_MB = 1;
const emptyForm = {
  title: "",
  category: "",
  price: "",
  oldPrice: "",
  maxPrice: "",
  imageUrl: "",
};

const money = (n) => `$${Number(n).toFixed(2)}`;

const ACCENT = "#72bef7";
const ACCENT_DARK = "#5fb0ee";

const styles = {
  page: { fontFamily: '"Montserrat", sans-serif', color: "#222" },

  title: { fontSize: "1.15rem", letterSpacing: "2.5px" },
  subtitle: { fontSize: "0.9rem", color: "#777", minHeight: "1.4em" },

  alert: {
    maxWidth: 1000,
    background: "#eaf6ff",
    border: 0,
    borderLeft: `4px solid ${ACCENT}`,
    borderRadius: 0,
    color: "#222",
  },
  link: { color: ACCENT, fontWeight: 600, textDecoration: "none" },

  card: {
    maxWidth: 680,
    background: "#fff",
    border: "1px solid #eee",
    borderTop: "2px solid #000",
    padding: "2rem",
  },
  section: {
    fontSize: "0.8rem",
    fontWeight: 700,
    letterSpacing: "2px",
    textTransform: "uppercase",
    margin: "0 0 1.1rem",
    paddingBottom: "0.6rem",
    borderBottom: "1px solid #eee",
  },
  label: { fontSize: "0.82rem", fontWeight: 600, letterSpacing: "0.5px", marginBottom: 6 },
  hint: { fontSize: "0.78rem", color: "#888", marginTop: 6 },

  input: {
    height: 46,
    background: "#f6f6f6",
    border: "1px solid transparent",
    borderRadius: 0,
    fontSize: "0.95rem",
  },
  prefix: {
    background: "#ececec",
    border: "1px solid transparent",
    borderRadius: 0,
    color: "#555",
    fontSize: "0.9rem",
  },


  primaryBtn: {
    "--bs-btn-bg": ACCENT,
    "--bs-btn-border-color": ACCENT,
    "--bs-btn-color": "#fff",
    "--bs-btn-hover-bg": ACCENT_DARK,
    "--bs-btn-hover-border-color": ACCENT_DARK,
    "--bs-btn-hover-color": "#fff",
    "--bs-btn-active-bg": ACCENT_DARK,
    "--bs-btn-active-border-color": ACCENT_DARK,
    "--bs-btn-active-color": "#fff",
    "--bs-btn-focus-shadow-rgb": "114, 190, 247",
    height: 50,
    borderRadius: 3,
    letterSpacing: "1.5px",
    fontSize: "0.85rem",
  },
  secondaryBtn: { height: 50, borderRadius: 3, fontSize: "0.85rem" },

  previewWrap: { maxWidth: 360, top: 24 },
  previewCard: {
    background: "#fff",
    border: "1px solid #eee",
    borderTop: "2px solid #000",
    padding: "1.25rem",
  },
  previewTitle: { fontSize: "0.8rem", letterSpacing: "2px" },
  badgeReady: { fontSize: "0.7rem", fontWeight: 700, letterSpacing: "1px", color: "#2e9b2e" },
  badgePending: { fontSize: "0.7rem", fontWeight: 700, letterSpacing: "1px", color: "#aaa" },

  imgWrap: { position: "relative" },
  imgBox: { background: "#f5f5f5", overflow: "hidden" },
  img: { width: "100%", height: "100%", objectFit: "cover", mixBlendMode: "multiply" },
  sale: {
    position: "absolute",
    top: 10,
    left: 10,
    zIndex: 2,
    padding: "3px 10px",
    background: "#000",
    color: "#fff",
    fontSize: "0.7rem",
    fontWeight: 700,
    letterSpacing: "1px",
  },
  cardName: { fontSize: "0.95rem", lineHeight: 1.45 },
  cardPrice: { fontSize: "0.95rem" },
  catTag: { fontSize: "0.75rem", color: "#888" },
};

export default function AddProduct({ products = {}, onAdd }) {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [added, setAdded] = useState(null);
  const [category, setCategory] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    price: "",
    stock: "",
    image: "",
    category: "",
    oldPrice: "",
    maxPrice: ""
  })

  const API = "http://localhost:3000/all/category";
  const API2 = "http://localhost:3000/add-product";

  useEffect(() => {
    async function userData() {
      const response = await axios.get(API);

      if (response.status == 200) {
        setCategory(response.data.category);
      }
      else {
        console.log();
      }
    }
    userData();
  }, [category]);



  const image = formData.image;

  const nextId = useMemo(() => {
    const ids = Object.values(products)
      .flat()
      .map((p) => p.id);
    return ids.length ? Math.max(...ids) + 1 : 1;
  }, [products]);

  const setField = (name) => (e) => {
    setForm((f) => ({ ...f, [name]: e.target.value }));
    setErrors((er) => ({ ...er, [name]: undefined, ...(name === "imageUrl" ? { image: undefined } : {}) }));
  };


  const validate = () => {
    const er = {};
    const { title, category, price, oldPrice, maxPrice, stock, image } = formData;

    if (!title.trim()) er.title = "Enter the product name.";
    if (!category) er.category = "Select a category.";
    if (!(Number(price) > 0)) er.price = "Enter a valid price (greater than 0).";
    if (oldPrice !== "" && !(Number(oldPrice) > Number(price)))
      er.oldPrice = "Old price must be greater than the price.";
    if (maxPrice !== "" && !(Number(maxPrice) > Number(price)))
      er.maxPrice = "Max price must be greater than the price.";
    if (oldPrice !== "" && maxPrice !== "")
      er.maxPrice = "Do not enter both old price and a price range.";
    if (stock === "" || !Number.isInteger(Number(stock)) || Number(stock) < 0)
      er.stock = "Enter a valid stock (0 or more).";
    if (!/^https?:\/\/\S+$/i.test(image))
      er.image = "Enter a valid image URL.";

    return er;
  };

  const handleSubmit = () => {
    console.log(formData);

    axios.post(API2, formData);
  };

  const handleReset = () => {
    setForm(emptyForm);
    clearImage();
    setErrors({});
  };

  const categoryTitle = (slug) => collections.find((c) => c.slug === slug)?.title;

  const hasOld = formData.oldPrice !== "" && Number(form.oldPrice) > 0;
  const hasMax = formData.maxPrice !== "" && Number(form.maxPrice) > 0;
  const isReady = formData.title.trim() && formData.category && Number(formData.price) > 0 && image;

  return (
    <Container as="main" fluid className="px-4 px-lg-5 pb-5" style={styles.page}>
      <div className="text-center mt-4 mb-4 mb-md-5">
        <h1 className="fw-bold mb-2" style={styles.title}>
          ADD PRODUCT
        </h1>
        {/* Empty space until a product is added, then its title */}
        <p className="mb-0" style={styles.subtitle}>
          {added ? added.product.title : "\u00A0"}
        </p>
      </div>

      {added && (
        <Alert className="mx-auto mb-4 d-flex align-items-center gap-2" role="status" style={styles.alert}>
          <FaCheckCircle style={{ color: ACCENT, flexShrink: 0 }} />
          <span>
            <strong>"{added.product.title}"</strong> was added to {categoryTitle(added.category)}.{" "}
            <Link to={`/collections/${added.category}`} style={styles.link}>
              View collection
            </Link>
          </span>
        </Alert>
      )}

      <Row className="g-4 g-lg-5 justify-content-center">
        <Col xs={12} lg={7}>
          <Form
            className="ms-lg-auto mx-auto mx-lg-0"
            style={styles.card}
            onSubmit={handleSubmit}
            noValidate
          >
            <h2 style={styles.section}>Product details</h2>

            <Form.Group className="mb-3" controlId="ap-title">
              <Form.Label style={styles.label}>Product name *</Form.Label>
              <Form.Control
                type="text"
                value={formData.title}
                onChange={(e) => { setFormData({ ...formData, title: e.target.value }) }}
                placeholder="e.g. Men Quarter Zip Fleece Jacket"
                isInvalid={!!errors.title}
                style={styles.input}
              />
              <Form.Control.Feedback type="invalid">{errors.title}</Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-4" controlId="ap-category">
              <Form.Label style={styles.label}>Category *</Form.Label>
              <Form.Select
                value={formData.category}
                onChange={(e) => { setFormData({ ...formData, category: e.target.value }) }}
                isInvalid={!!errors.category}
                style={styles.input}
              >
                <option value="">Select a category</option>
                {

                  category.map((element, index) => {
                    return (
                      <option key={index} value={element._id}>{element.categoryname}</option>
                    )

                  })
                }
              </Form.Select>
              <Form.Control.Feedback type="invalid">{errors.category}</Form.Control.Feedback>
            </Form.Group>

            <h2 style={styles.section}>Pricing</h2>

            <Row className="g-3 mb-1">
              <Col xs={12} sm={4}>
                <Form.Group controlId="ap-price">
                  <Form.Label style={styles.label}>Price *</Form.Label>
                  <InputGroup hasValidation>
                    <InputGroup.Text style={styles.prefix}>$</InputGroup.Text>
                    <Form.Control
                      type="number"
                      min="0"
                      step="0.01"
                      value={formData.price}
                      onChange={(e) => { setFormData({ ...formData, price: e.target.value }) }}
                      isInvalid={!!errors.price}
                      style={styles.input}
                    />
                    <Form.Control.Feedback type="invalid">{errors.price}</Form.Control.Feedback>
                  </InputGroup>
                </Form.Group>
              </Col>

              <Col xs={12} sm={4}>
                <Form.Group controlId="ap-old">
                  <Form.Label style={styles.label}>Old price</Form.Label>
                  <InputGroup hasValidation>
                    <InputGroup.Text style={styles.prefix}>$</InputGroup.Text>
                    <Form.Control
                      type="number"
                      min="0"
                      step="0.01"
                      value={formData.oldPrice}
                      onChange={(e) => { setFormData({ ...formData, oldPrice: e.target.value }) }}
                      placeholder="optional"
                      isInvalid={!!errors.oldPrice}
                      style={styles.input}
                    />
                    <Form.Control.Feedback type="invalid">{errors.oldPrice}</Form.Control.Feedback>
                  </InputGroup>
                </Form.Group>
              </Col>

              <Col xs={12} sm={4}>
                <Form.Group controlId="ap-max">
                  <Form.Label style={styles.label}>Max price</Form.Label>
                  <InputGroup hasValidation>
                    <InputGroup.Text style={styles.prefix}>$</InputGroup.Text>
                    <Form.Control
                      type="number"
                      min="0"
                      step="0.01"
                      value={formData.maxPrice}
                      onChange={(e) => { setFormData({ ...formData, maxPrice: e.target.value }) }}
                      placeholder="range"
                      isInvalid={!!errors.maxPrice}
                      style={styles.input}
                    />
                    <Form.Control.Feedback type="invalid">{errors.maxPrice}</Form.Control.Feedback>
                  </InputGroup>
                </Form.Group>
              </Col>
            </Row>
            <p style={{ ...styles.hint, marginBottom: "1.5rem" }}>
              Use either Old price (strikethrough) or Max price (range), not both.
            </p>

            {formData.stock !== "" && (
              <p className="mb-0 mt-1" style={styles.catTag}>
                {Number(formData.stock) > 0 ? `In stock: ${formData.stock}` : "Out of stock"}
              </p>
            )}

            <Form.Group className="mb-4" controlId="ap-stock">
              <Form.Label style={styles.label}>Stock *</Form.Label>
              <Form.Control
                type="number"
                min="0"
                step="1"
                value={formData.stock}
                onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                placeholder="e.g. 50"
                isInvalid={!!errors.stock}
                style={styles.input}
              />
              <Form.Control.Feedback type="invalid">{errors.stock}</Form.Control.Feedback>
            </Form.Group>

            <h2 style={styles.section}>Image</h2>

            <div className="mb-4">

              <Form.Control
                type="url"
                value={formData.image}
                onChange={(e) => { setFormData({ ...formData, image: e.target.value }) }}
                placeholder="https://example.com/image.jpg"
                aria-label="Image URL"
                style={styles.input}
              />
              {errors.image && <div className="text-danger small mt-2">{errors.image}</div>}
            </div>

            <div className="d-grid d-sm-flex gap-2 gap-sm-3">
              <Button type="submit" className="text-uppercase fw-bold px-5" style={styles.primaryBtn}>
                Add product
              </Button>
              <Button
                type="button"
                variant="outline-secondary"
                className="px-4"
                style={styles.secondaryBtn}
                onClick={handleReset}
              >
                Reset
              </Button>
            </div>
          </Form>
        </Col>

        <Col xs={12} lg={5}>
          <div className="sticky-lg-top mx-auto mx-lg-0" style={styles.previewWrap}>
            <div style={styles.previewCard}>
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h2 className="fw-bold mb-0" style={styles.previewTitle}>
                  PREVIEW
                </h2>
                <span style={isReady ? styles.badgeReady : styles.badgePending}>
                  {isReady ? "READY" : "INCOMPLETE"}
                </span>
              </div>

              <div style={styles.imgWrap}>
                {hasOld && <span style={styles.sale}>SALE</span>}

                <div
                  className="ratio ratio-1x1 d-flex align-items-center justify-content-center text-secondary small"
                  style={styles.imgBox}
                >
                  {image ? (
                    <img src={image} alt={form.title || "Preview"} style={styles.img} />
                  ) : (
                    <span className="d-flex align-items-center justify-content-center">Image preview</span>
                  )}
                </div>
              </div>

              {formData.category && (
                <p className="mt-3 mb-0" style={styles.catTag}>
                  {categoryTitle(formData.category)}
                </p>
              )}
              <h3 className={`fw-medium mb-1 ${formData.category ? "mt-1" : "mt-3"}`} style={styles.cardName}>
                {formData.title || "Product name"}
              </h3>
              <p className="mb-0" style={styles.cardPrice}>
                {hasOld && (
                  <span className="text-secondary text-decoration-line-through me-2">
                    {money(formData.oldPrice)}
                  </span>
                )}
                {formData.price !== "" ? money(formData.price) : "$0.00"}
                {hasMax && <> – {money(formData.maxPrice)}</>}
              </p>
            </div>
          </div>
        </Col>
      </Row>
    </Container>
  );
}