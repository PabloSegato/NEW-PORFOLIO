import { Route, Routes } from "react-router-dom";
import AboutMeApp from "./pages/AboutMeApp";
import CardProyectsApp from "./pages/CardProyectsApp";
import ContactMeApp from "./pages/ContactMeApp";
import FooterApp from "./pages/FooterApp";
import HeroApp from "./pages/HeroApp";
import NavbarApp from "./pages/NavbarApp";

const PorfolioApp = () => {
  return (
    <div className="App">
      <NavbarApp />
      <Routes>
        <Route path="/" element={<HeroApp />} />
        <Route path="/AboutMe" element={<AboutMeApp />} />
        <Route path="/Proyects" element={<CardProyectsApp />} />
        <Route path="/ContactMe" element={<ContactMeApp />} />
      </Routes>

      <hr />
      <FooterApp />
    </div>
  );
};

export default PorfolioApp;
