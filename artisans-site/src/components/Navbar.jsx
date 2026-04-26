import logo from "../assets/logo.png";
import { Link } from "react-router-dom";

function Navbar({ search, setSearch }) {
    return (
        <header className="navbar">
            <img src={logo} alt="Logo Artisans" className="logo" />

            <input
                type="text"
                placeholder="Rechercher un artisan..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="search-bar"
            />

            <nav className="nav-links">
                <Link to="/">Accueil</Link>
                <Link to="/batiment">Bâtiment</Link>
                <Link to="/services">Services</Link>
                <Link to="/fabrication">Fabrication</Link>
                <Link to="/alimentation">Alimentation</Link>
                <Link to="/contact">Contact</Link>
            </nav>
        </header>
    );
}

export default Navbar;