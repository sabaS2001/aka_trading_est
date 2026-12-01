import { NavLink } from 'react-router-dom';
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import style from "./navbar.module.scss";

interface NavbarProps {
    /** Transparent overlay style for hero sections (Home only). Defaults to the solid header used on every inner page. */
    transparent?: boolean;
}

// Plain nav links. "Contact Us" is pulled out as a distinct CTA button below.
const links = [
    { to: "/about", label: "About Us" },
    { to: "/products", label: "Products" },
    // { to: "/news", label: "News" },
    // { to: "/reference", label: "References" },
    { to: "/career", label: "Careers" },
];

function Navbar({ transparent = false }: NavbarProps) {
    return (
        <nav
            className={`navbar navbar-expand-lg w-100 px-4 ${transparent ? "navbar-dark" : "navbar-light"} ${style.navBar} ${transparent ? style.transparent : style.solid}`}
        >
            <div className="container">
                <NavLink className={`navbar-brand ${style.brand}`} to="/">
                    <img
                        src={transparent ? "/assets/images/logos/akalogo_white.webp" : "/assets/images/logos/akalogo2.png"}
                        alt="AKA Company Logo"
                    />
                </NavLink>
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNavDropdown"
                    aria-controls="navbarNavDropdown"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse justify-content-end" id="navbarNavDropdown">
                    <NavLink to="/" className={style.mobileBrand}>
                        <img src="/assets/images/logos/akalogo_white.webp" alt="AKA Company Logo" />
                    </NavLink>
                    <hr className={style.menuDivider} />
                    <ul className={`navbar-nav ${style.navbarNav}`}>
                        {links.map((link) => (
                            <li className="nav-item" key={link.to}>
                                <NavLink
                                    className={({ isActive }) => `nav-link ${style.navLink} ${isActive ? style.active : ""}`}
                                    to={link.to}
                                >
                                    {link.label}
                                </NavLink>
                            </li>
                        ))}
                        <li className={`nav-item ${style.ctaItem}`}>
                            <NavLink to="/contact" className={style.ctaButton}>
                                Contact Us
                            </NavLink>
                        </li>
                    </ul>
                    <hr className={style.menuDivider} />
                    <div className={style.mobileSocial}>
                        <a
                            href="https://www.facebook.com/AkaTrading/"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="AKA Trading Est on Facebook"
                        >
                            <FaFacebookF />
                        </a>
                        <a
                            href="https://www.instagram.com/aka_trading_jordan/"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="AKA Trading Est on Instagram"
                        >
                            <FaInstagram />
                        </a>
                    </div>
                </div>
            </div>
        </nav>
    )
}

export default Navbar;
