import React from "react";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-logo">
          <h3>IP Tracker</h3>
          <p>Find IP location, country, and ISP instantly.</p>
        </div>
        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <p><a href="/">Home</a></p>
            <p><a href="#tracker">Tracker</a></p>
            <p><a href="/about">About</a></p>
          </ul>
        </div>
        <div className="footer-social">
          <h4>Follow Us</h4>
          <div className="social-icons">
            <a href="#">🌐</a>
            <a href="#">💼</a>
            <a href="#">📸</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        © 2025 IP Tracker 
      </div>
    </footer>
  );
}

export default Footer;
