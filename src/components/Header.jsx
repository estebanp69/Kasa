
import { NavLink } from "react-router-dom";
import "../styles/Header.scss";
import logo from "../assets/logo.png";

function Header() {
  return (
    <header className="header" aria-label="Kasa, retour à l'accueil">
      <NavLink to="/">
        <img src={logo} alt="Kasa" />
      </NavLink>

      <nav className="header__nav">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            isActive ? "header__nav-link active" : "header__nav-link"
          }
        >
          Accueil
        </NavLink>

        <NavLink
          to="/about"
          className={({ isActive }) =>
            isActive ? "header__nav-link active" : "header__nav-link"
          }
        >
          À Propos
        </NavLink>
      </nav>
    </header>
  );
}

export default Header;
