import { NavLink } from "react-router-dom";
import "bootstrap";
import style from "./navbarDark.module.scss";

function NavBarDark() {
  return (
    <nav
      className="navbar navbar-expand-lg m-0 top-0 start-0 w-100 px-4 pt-5 border-black border-bottom"
      id={style.navbarDark}
    >
      <div className="container">
        <NavLink className="navbar-brand" to="/">
          <img
            src={"../assets/images/logos/akalogo2.png"}
            id="logo"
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
        <div
          className="collapse navbar-collapse justify-content-end"
          id="navbarNavDropdown"
        >
          <ul className="navbar-nav" id={style.navbarNav}>
            <li className="nav-item mx-2" id={style.navItem}>
              <NavLink
                className="nav-link "
                id={style.navLink}
                to="/about"
              >
                About Us
              </NavLink>
            </li>
            <li className="nav-item mx-2" id={style.navItem}>
              <NavLink
                className="nav-link "
                id={style.navLink}
                to="/products"
              >
                Products
              </NavLink>
            </li>
            <li className="nav-item mx-2" id={style.navItem}>
              <NavLink
                className="nav-link "
                id={style.navLink}
                to="/news"
              >
                News
              </NavLink>
            </li>
            <li className="nav-item mx-2" id={style.navItem}>
              <NavLink
                className="nav-link "
                id={style.navLink}
                to="/reference"
              >
                References
              </NavLink>
            </li>
            <li className="nav-item mx-2" id={style.navItem}>
              <NavLink
                className="nav-link "
                id={style.navLink}
                to="/career"
              >
                Careers
              </NavLink>
            </li>
            <li className="nav-item mx-2" id={style.navItem}>
              <NavLink
                className="nav-link "
                id={style.navLink}
                to="/contact"
              >
                Contact Us
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
export default NavBarDark;
