
import { Link } from "react-router-dom";
import logo from "../assets/forgotten-depths-logo.webp";

function Navbar({ cartCount, onCartClick }) {
  return (
    <header className="site-header">
      <div className="brand">
        <Link to="/">
          <img src={logo} alt="The Forgotten Depths Bookstore" />
        </Link>
      </div>

      <nav className="navigation">
        <Link to="/">Home</Link>
        <Link to="/catalog">Catalog</Link>

        <Link
          to="/search"
          className="navigation-search"
          aria-label="Search the archives"
          title="Search the archives"
        >
          <span>⌕</span>
        </Link>

        <Link to="/elder-scrolls">Elder Scrolls</Link>
        <Link to="/warhammer">Warhammer 40K</Link>
        <Link to="/orders">Order History</Link>
      </nav>

      <div className="header-actions">
        <button className="cart-button" onClick={onCartClick}>
          Cart ({cartCount})
        </button>
      </div>
    </header>
  );
}

export default Navbar;
