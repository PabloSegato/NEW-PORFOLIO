import { Link, useLocation } from "react-router-dom";
import "../styles/NavBarApp.modules.css";

const NavbarApp = () => {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="nav-container">
        {/* Logo o nombre */}
        <div className="nav-logo">
          <Link to="/">PNS-DEVELOPMENT</Link>
        </div>

        {/* Menú para desktop */}
        <ul className="nav-menu">
          <li className="nav-item">
            <Link
              to="/"
              className={`nav-link ${
                location.pathname === "/" ? "active" : ""
              }`}
            >
              Home
            </Link>
          </li>
          <li className="nav-item">
            <Link
              to="/AboutMe"
              className={`nav-link ${
                location.pathname === "/AboutMe" ? "active" : ""
              }`}
            >
              About me
            </Link>
          </li>
          <li className="nav-item">
            <Link
              to="/Proyects"
              className={`nav-link ${
                location.pathname === "/Proyects" ? "active" : ""
              }`}
            >
              Portfolio
            </Link>
          </li>
          <li className="nav-item">
            <Link
              to="/ContactMe"
              className={`nav-link ${
                location.pathname === "/ContactMe" ? "active" : ""
              }`}
            >
              Contact me
            </Link>
          </li>
        </ul>

        {/* Menú hamburguesa para móvil */}
        <div className="nav-toggle">
          <span className="bar">Home</span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>
      </div>
    </nav>
  );
};

export default NavbarApp;
