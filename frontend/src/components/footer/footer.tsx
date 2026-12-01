import { NavLink } from "react-router-dom";
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import styles from "./footer.module.scss";

const quickLinks = [
    { to: "/about", label: "About Us" },
    { to: "/products", label: "Products" },
    // { to: "/news", label: "News" },
    // { to: "/reference", label: "References" },
    { to: "/career", label: "Careers" },
    { to: "/contact", label: "Contact Us" },
];

function Footer() {
    return (
        <footer className={styles.footer}>
            <div className="container">
                <div className="row gy-5">
                    <div className="col-12 col-lg-4">
                        <img
                            src={"/assets/images/logos/akalogo2.png"}
                            alt="Aka Trading Est Logo"
                            className={styles.logo}
                        />
                        <p className={styles.blurb}>
                            Leading provider of construction materials, wood industry
                            supplies, and building cladding solutions in Amman, Jordan
                            since 1998.
                        </p>
                        <div className={styles.social}>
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

                    <div className="col-6 col-lg-3">
                        <h6 className={styles.heading}>Quick Links</h6>
                        <ul className={styles.linkList}>
                            {quickLinks.map((link) => (
                                <li key={link.to}>
                                    <NavLink to={link.to}>{link.label}</NavLink>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="col-6 col-lg-5">
                        <h6 className={styles.heading}>Get In Touch</h6>
                        <ul className={styles.contactList}>
                            <li>
                                <span className={styles.contactLabel}>Email:</span>
                                <a href="mailto:info@aka-trading.com">info@aka-trading.com</a>
                            </li>
                            <li>
                                <span className={styles.contactLabel}>Phone Number:</span>
                                <a href="tel:+96264202240">+962 6 420 2240</a>
                            </li>
                            <li>
                                <span className={styles.contactLabel}>Address:</span>
                                <a
                                    href="https://www.google.com/maps?q=AKA+Trading+Est+Amman"
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    Abu Bakr Al-Siddeeq St 172, Amman, Jordan
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className={styles.bottomBar}>
                    <p>Copyrights &copy; 2026 AKA Trading Est.</p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
