import { Link } from "react-router-dom";
import "../styles/Header.scss";
import logo from "../assets/logo.png";

function Header() {
  return (
    <header className="header" aria-label="Kasa, retour à l'accueil">
      <Link to="/">
        <img src={logo} alt=""/>
      </Link>

      <nav className="header__nav">
        <Link to="/" className="header__nav-link active">
          Accueil
        </Link>

        <Link to="/about" className="header__nav-link">
          A Propos
        </Link>
      </nav>
    </header>
  );
}

export default Header;
