import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmpwd, setConfirmpwd] = useState("");
  const [msg, setMsg] = useState("");

  const API = "http://localhost:3000/register";

  const handlesubmit = async (e) => {
    e.preventDefault();

    const message = await axios.post(API, {
      email,
      password,
      confirmpwd
    });

    setMsg(message.data.msg);
  };

  return (
    <div className="container-fluid d-flex align-items-center min-vh-100" style={{ backgroundColor: "#F3F0FF" }}>
      <div className="container">
        <div className="row align-items-center justify-content-center g-4">

          <div className="col-md-5">
            <div className="card shadow-lg border-0 rounded-4 p-4">

              <h3 className="text-center fw-bold mb-2" style={{ color: "#4C1D95" }}>
                Create Account
              </h3>

              <p className="text-center text-secondary mb-4">
                Register your StudentHub account
              </p>

              {msg && (
                <div className="alert alert-info text-center py-2">
                  {msg}
                </div>
              )}

              <form onSubmit={handlesubmit}>

                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Email Address
                  </label>

                  <input
                    type="email"
                    className="form-control py-2"
                    placeholder="Enter your email"
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Password
                  </label>

                  <input
                    type="password"
                    className="form-control py-2"
                    placeholder="Enter your password"
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label fw-semibold">
                    Confirm Password
                  </label>

                  <input
                    type="password"
                    className="form-control py-2"
                    placeholder="Confirm your password"
                    onChange={(e) => setConfirmpwd(e.target.value)}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="btn text-white w-100 py-2 fw-bold rounded-3"
                  style={{
                    background: "linear-gradient(100deg, #6D28D9, #4338CA)"
                  }}
                >
                  Create Account
                </button>

              </form>

              <p className="text-center text-secondary mt-4 mb-0">
                Already have an account?

                <Link to="/login" className="fw-bold text-decoration-none ms-1" style={{ color: "#6D28D9" }}>
                  Login
                </Link>
              </p>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Register;
