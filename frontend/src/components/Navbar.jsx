import React, { useState } from "react";
import "../componentStyles/Navbar.css";
import { Link } from "react-router-dom";
import SearchIcon from "@mui/icons-material/Search";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import CloseIcon from "@mui/icons-material/Close";
import MenuIcon from "@mui/icons-material/Menu";

function Navbar() {

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const isAuthenticated = false;

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <Link to="/" onClick={() => setIsMenuOpen(false)} style={{display: 'flex', justifyContent: 'center', alignItems: 'center'}}><img src="/VENDURE_Logo.png" alt="" height="50px"/> Vendure</Link>
        </div>
        <div className={`navbar-links ${isMenuOpen ? 'active' : ''}`}>
          <ul>
            <li>
              <Link to="/"> Home</Link>
            </li>
            <li>
              <Link to="/products"> Products</Link>
            </li>
            <li>
              <Link to="/about-us"> About Us</Link>
            </li>
            <li>
              <Link to="/contact-us"> Contact Us</Link>
            </li>
          </ul>
        </div>
        <div className="navbar-icons">
          {/* Search */}
          {/* <div className="search-container">
            <form className="search-form">
              <input
                type="text"
                className="search-input"
                placeholder="Search Products"
              />
              <button>
                <SearchIcon />
              </button>
            </form>
          </div> */}
          {/* Button */}
          <div className="cart-container">
            <Link to="/cart"><ShoppingCartIcon className="icon" /></Link>
            <Link className="register-link">{!isAuthenticated && <PersonAddIcon className="icon" />}</Link>
            <div className="navbar-hamburger" onClick={toggleMenu}>
              {isMenuOpen ? <CloseIcon className="icon" /> : <MenuIcon className="icon" />}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
