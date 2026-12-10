import { useState } from "react";
import { Row, Col } from "react-bootstrap";
import { FaCheck, FaTimes } from "react-icons/fa";
import { Link } from "react-router-dom";
import "../components/ui/Account.css";

const BENEFITS = [
  "Faster checkout",
  "Save multiple shipping addresses",
  "View and track orders and more",
];

export default function Account() {
  const [showRegister, setShowRegister] = useState(false);

  const [login, setLogin] = useState({ email: "", password: "" });
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirm: "",
  });
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    console.log("Sign in", login);
  };

  const handleRegister = (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) {
      setError("Password ane Confirm password sarkha nathi.");
      return;
    }
    setError("");
    console.log("Register", form);
  };

  const closeRegister = () => {
    setShowRegister(false);
    setError("");
  };

  const setField = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  return (
    <section className="acc-page">
      <div className="acc-wrap">
        <h1 className="acc-title">ACCOUNT</h1>

        {!showRegister ? (
          <Row className="g-4">
            <Col md={6}>
              <div className="acc-card">
                <p className="acc-small">New here?</p>
                <p className="acc-lead">Registration is free and easy!</p>

                <ul className="acc-benefits">
                  {BENEFITS.map((b) => (
                    <li key={b}>
                      <FaCheck aria-hidden="true" /> {b}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  className="acc-btn"
                  onClick={() => setShowRegister(true)}
                >
                  CREATE AN ACCOUNT
                </button>
              </div>
            </Col>

            <Col md={6}>
              <form className="acc-card" onSubmit={handleLogin}>
                <p className="acc-small">Already registered?</p>

                <label className="acc-label" htmlFor="login-email">
                  Email address
                </label>
                <input
                  id="login-email"
                  type="email"
                  className="acc-input"
                  value={login.email}
                  onChange={(e) => setLogin({ ...login, email: e.target.value })}
                  required
                />

                <label className="acc-label" htmlFor="login-password">
                  Password
                </label>
                <input
                  id="login-password"
                  type="password"
                  className="acc-input"
                  value={login.password}
                  onChange={(e) => setLogin({ ...login, password: e.target.value })}
                  required
                />

                <div className="acc-actions">
                  <button type="submit" className="acc-btn">
                    SIGN IN
                  </button>
                  <Link to="/forgot-password" className="acc-link">
                    Forgot your password?
                  </Link>
                </div>
              </form>
            </Col>
          </Row>
        ) : (

          <form className="acc-card acc-register" onSubmit={handleRegister}>
            <div className="acc-register-head">
              <p className="acc-small">Create an account</p>
              <button type="button" className="acc-close" onClick={closeRegister}>
                <FaTimes aria-hidden="true" /> CLOSE
              </button>
            </div>

            {[
              { key: "firstName", label: "First name", type: "text" },
              { key: "lastName", label: "Last name", type: "text" },
              { key: "email", label: "Email address", type: "email" },
              { key: "password", label: "Password", type: "password" },
              { key: "confirm", label: "Confirm password", type: "password" },
            ].map((f) => (
              <Row className="acc-row align-items-center" key={f.key}>
                <Col md={4} className="text-md-end">
                  <label className="acc-label acc-label-inline" htmlFor={`reg-${f.key}`}>
                    {f.label}
                  </label>
                </Col>
                <Col md={5}>
                  <input
                    id={`reg-${f.key}`}
                    type={f.type}
                    className="acc-input"
                    value={form[f.key]}
                    onChange={setField(f.key)}
                    required
                  />
                </Col>
              </Row>
            ))}

            {error && (
              <Row>
                <Col md={{ span: 5, offset: 4 }}>
                  <p className="acc-error">{error}</p>
                </Col>
              </Row>
            )}

            <Row>
              <Col md={{ span: 5, offset: 4 }}>
                <div className="acc-actions">
                  <button type="submit" className="acc-btn">
                    Register
                  </button>
                  <button type="button" className="acc-link acc-link-btn" onClick={closeRegister}>
                    Cancel
                  </button>
                </div>
              </Col>
            </Row>
          </form>
        )}
      </div>
    </section>
  );
}