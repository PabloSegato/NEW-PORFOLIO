import { Link } from "react-router-dom";
import "../styles/FooterApp.modules.css";
const FooterApp = () => {
  return (
    <>
      <footer className="main-footer">
        <div className="footer-content">
          <div className="footer-section links">
            <h3>Navegación</h3>
            <ul>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/AboutMe">About me</Link>
              </li>
              <li>
                <Link to="/Proyects">Portfolio</Link>
              </li>
              <li>
                <Link to="/ContactMe">Contact me</Link>
              </li>
            </ul>
          </div>

          <div className="footer-section social-contact">
            <h3>Contáctame</h3>
            <p>
              Email: {""}
              <a href="mailto:pablo.segato47@gmail.com">
                pablo.segato47@gmail.com
              </a>
            </p>
            <div className="socials">
              <a
                href="https://www.linkedin.com/in/segato-pablo-nicolas/"
                target="_blank"
              >
                LinkedIn
              </a>
              <a href="https://github.com/PabloSegato" target="_blank">
                GitHub
              </a>
            </div>
          </div>

          <div className="footer-section quote">
            <h3>Desarrollo Frontend</h3>
            <p>"Disciplina y pasión por el aprendizaje continuo."</p>
          </div>
        </div>

        <div className="footer-bottom">
          &copy; 2025 [Segato Pablo Nicolas]. Todos los derechos reservados.
        </div>
      </footer>
    </>
  );
};

export default FooterApp;
