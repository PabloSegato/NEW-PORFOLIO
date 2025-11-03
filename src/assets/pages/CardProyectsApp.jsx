import foto from "../img/IMC_CALCULATOR.png";
import foto2 from "../img/FILM_SEARCHER.png";
import foto3 from "../img/APP_WEATHER.JPG";
import "../styles/CardProyects.modules.css";
const CardProyectsApp = () => {
  return (
    <>
      <div className="container-cards">
        <div className="card">
          <img
            src={foto}
            className="card-img-top"
            alt="Previsualizacion de proyecto"
          />
          <div className="card-body">
            <h5 className="card-title">IMC Calculator</h5>
            <p className="card-text">
              Desarrollo de una calculadora de Índice de Masa Corporal (IMC)
              que, además de calcular el resultado, proporciona una
              clasificación automática según los estándares de salud, ofreciendo
              al usuario una interpretación inmediata de su valor obtenido.
            </p>
            <a
              href="https://imc-pnsdeveloper.netlify.app/"
              className="btn btn-primary"
            >
              Go to Netlify
            </a>
            <a
              href="https://github.com/PabloSegato/IMC-Calculate"
              className="btn btn-primary"
            >
              Go GitHub
            </a>
          </div>
        </div>
        <div className="card">
          <img
            src={foto2}
            className="card-img-top"
            alt="Previsualizacion de proyecto"
          />
          <div className="card-body">
            <h5 className="card-title">Film Searcher</h5>
            <p className="card-text">
              Desarrollo de una aplicación de búsqueda de películas que consume
              una API externa para mostrar información detallada organizada en
              tablas intuitivas, facilitando el acceso a datos cinematográficos
              de manera estructurada y eficiente.
            </p>
            <a
              href="https://films-search-pnsdeveloper.netlify.app/"
              className="btn btn-primary"
            >
              Go to Netlify
            </a>
            <a
              href="https://github.com/PabloSegato/Films_Web"
              className="btn btn-primary"
            >
              Go GitHub
            </a>
          </div>
        </div>
        <div className="card">
          <img
            src={foto3}
            className="card-img-top"
            alt="Previsualizacion de proyecto"
          />
          <div className="card-body">
            <h5 className="card-title">App Weather</h5>
            <p className="card-text">
              Desarrollo de una calculadora de Índice de Masa Corporal (IMC)
              que, además de calcular el resultado, proporciona una
              clasificación automática según los estándares de salud, ofreciendo
              al usuario una interpretación inmediata de su valor obtenido.
            </p>
            <a
              href="https://appweather-pnsdeveloper.netlify.app/"
              className="btn btn-primary"
            >
              Go to Netlify
            </a>
            <a
              href="https://github.com/PabloSegato/App-Weather"
              className="btn btn-primary"
            >
              Go GitHub
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default CardProyectsApp;
