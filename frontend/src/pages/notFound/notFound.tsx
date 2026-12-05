import { Fragment } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/navbar/navbar";
import Footer from "../../components/footer/footer";
import Seo from "../../components/seo/seo";
import styles from "./notFound.module.scss";

const quickLinks = [
  { to: "/products", label: "Browse Products" },
  { to: "/about", label: "About Us" },
  { to: "/contact", label: "Contact Us" },
];

function NotFound() {
  return (
    <Fragment>
      <Seo
        title="Page Not Found"
        description="The page you're looking for doesn't exist or may have moved."
        path="/404"
        noIndex
      />
      <Navbar />
      <main className={styles.notFound}>
        <div className={styles.content}>
          <span className={styles.code}>404</span>
          <h1>Page Not Found</h1>
          <p>
            Sorry, we couldn't find the page you were looking for. It may have
            been moved, renamed, or no longer exists.
          </p>

          <Link to="/" className={`btn-aka btn-aka-primary ${styles.homeBtn}`}>
            Back to Home
          </Link>

          <div className={styles.divider} />

          <p className={styles.quickLinksLabel}>Or try one of these:</p>
          <div className={styles.quickLinks}>
            {quickLinks.map((link) => (
              <Link key={link.to} to={link.to} className="btn-aka btn-aka-outline">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </Fragment>
  );
}

export default NotFound;
