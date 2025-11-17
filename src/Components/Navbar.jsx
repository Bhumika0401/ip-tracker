import React, { useState } from "react";
import { Link } from "react-router-dom";
import LoginModal from "../pages/LoginModal";
function Navbar({ onLoginClick }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  return (
    <header className="main-header">
      <div className="container nav-container" style={{display:"flex"}}>
        
        <div className="logo">
          <Link to="/">🌐 IP Tracker</Link>
        </div>

        <button className="nav-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </button>

        <nav className="main-nav">
          <ul className={`nav-list ${menuOpen ? "active" : ""}`}>
            <li><Link to="/">Home</Link></li>
            <li><a href="#tracker">Tracker</a></li>
            <li><a href="#faq">FAQ</a></li>
            <li><Link to="/about2">About</Link></li>
            <li><a href="#testimonials">Testimonials</a></li>
            <li><a href="/contact">Contact</a></li>

            {/* LOGIN MODAL BUTTON */}
            <li>
              <button 
                className="login-nav-btn"
                onClick={() => setShowLogin(true)}
              >
                Login
              </button>
              {showLogin && <LoginModal onClose={() => setShowLogin(false)} />}

            </li>

          </ul>
        </nav>

      </div>
    </header>
  );
}

export default Navbar;
