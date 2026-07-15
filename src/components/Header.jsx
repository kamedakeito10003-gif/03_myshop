// src/components/Header.jsx
import { Link } from "react-router-dom";

export default function Header({ cart }) {
  const cartCount = cart.total;

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <h1 className="site-header__title">
          <Link to="/">Myshop</Link>
        </h1>
        <nav className="site-header__nav">
          <Link to="/">home</Link>
          <Link to="/about">about</Link>
          <Link to="/favorites">favorites</Link>
          <Link to="/cart" className="site-header__cart-link">
            cart
            {cartCount > 0 && <span className="site-header__cart-badge">{cartCount}</span>}
          </Link>
        </nav>
      </div>
    </header>
  );
}