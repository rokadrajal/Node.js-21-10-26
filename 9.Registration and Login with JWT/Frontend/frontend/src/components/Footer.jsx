
import { Link } from "react-router-dom";

function Footer() {
    return (
        <footer className="mt-5 pt-5" style={{ backgroundColor: "#F3F0FF" }}>
            <div className="container">

                <div className="row g-4 pb-4">

                    <div className="col-md-4">
                        <h3 className="fw-bold mb-3" style={{ color: "#4C1D95" }}>
                            🎓 StudentHub
                        </h3>

                        <p className="text-secondary">
                            Learn Today, Lead Tomorrow!
                            Discover new skills, explore courses
                            and build your bright future with us.
                        </p>
                    </div>

                    <div className="col-md-4">
                        <h5 className="fw-bold mb-3" style={{ color: "#4C1D95" }}>
                            Quick Links
                        </h5>

                        <ul className="list-unstyled">
                            <li className="mb-2">
                                <Link to="/" className="text-decoration-none" style={{ color: "#475569" }}>
                                    Home
                                </Link>
                            </li>

                            <li className="mb-2">
                                <Link to="/about" className="text-decoration-none" style={{ color: "#475569" }}>
                                    About Us
                                </Link>
                            </li>

                            <li className="mb-2">
                                <Link to="/courses" className="text-decoration-none" style={{ color: "#475569" }}>
                                    Our Courses
                                </Link>
                            </li>

                            <li className="mb-2">
                                <Link to="/contact" className="text-decoration-none" style={{ color: "#475569" }}>
                                    Contact
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div className="col-md-4">
                        <h5 className="fw-bold mb-3" style={{ color: "#4C1D95" }}>
                            Contact Us
                        </h5>

                        <p className="text-secondary">📧 info@studenthub.com</p>
                        <p className="text-secondary">📞 +91 9876543210</p>
                        <p className="text-secondary">📍 India</p>
                    </div>

                </div>

                <div className="text-center py-3" style={{ backgroundColor: "#1E1B4B" }}>
                    <p className="text-white mb-0">
                        © 2026 StudentHub. All Rights Reserved.
                    </p>
                </div>

            </div>
        </footer>
    );
}

export default Footer;
