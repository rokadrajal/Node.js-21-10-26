
import { Link } from "react-router-dom";

function Header() {
    return (
        <nav className="navbar navbar-expand-lg  shadow-sm py-3" style={{ backgroundColor: "#F3F0FF" }}>
            <div className="container" >

                <Link className="navbar-brand fw-bold fs-3 text-primary" to="/">
                    🎓 StudentHub
                </Link>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarNav">

                    <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-3">

                        <li className="nav-item">
                            <Link className="nav-link active fw-semibold text-primary" to="/">
                                Home
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link fw-semibold text-dark">
                                About
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link fw-semibold text-dark" >
                                Courses
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link fw-semibold text-dark" >
                                Contact
                            </Link>
                        </li>

                    </ul>

                    <div className="d-flex gap-2 ms-lg-4 mt-3 mt-lg-0">

                        <Link to="/login" className="btn btn-outline-primary rounded-pill px-4 fw-semibold">
                            Login
                        </Link>

                        <Link to="/register" className="btn btn-primary rounded-pill px-4 fw-semibold">
                            Register
                        </Link>

                    </div>

                </div>
            </div>
        </nav>
    );
}

export default Header;
