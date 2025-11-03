import foto from "../img/foto-perfil.jpg";
import "../styles/HeroApp.modules.css";
const HeroApp = () => {
  return (
    <div className="container">
      <div>
        <h1>Welcome to my porfolio</h1>

        <img src={foto} alt="Avatar-Perfil" />

        <p>
          Hi! I'm Segato Pablo Nicolás (born '94). Currently fully immersed in
          Frontend Development, with a background in Physical Education and
          Lifeguarding. My previous experience has given me discipline and a
          passion for continuous learning. Discover my projects and the story
          behind this career change!
        </p>
      </div>
    </div>
  );
};

export default HeroApp;
