import React, { useState, useEffect } from "react";
import "./LoginModal.css";

function LoginModal({ onClose }) {
  const [showSignup, setShowSignup] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showLogin, setShowLogin] = useState(false);

  // Reset inputs whenever the form type changes
  useEffect(() => {
    setName("");
    setEmail("");
    setPassword("");
  }, [showSignup]);

  const handleLogin = (e) => {
    e.preventDefault();
    console.log("Login -> Email:", email, "Password:", password);
    // TODO: Add your login API call here
  };

  const handleSignup = (e) => {
    e.preventDefault();
    console.log("Signup -> Name:", name, "Email:", email, "Password:", password);
    // TODO: Add your signup API call here
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <span className="close-btn" onClick={onClose}>✖</span>

        {!showSignup ? (
          <form onSubmit={handleLogin}>
            <h2>Login</h2>
            <input
              type="email"
              placeholder="Email"
              className="modal-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Password"
              className="modal-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button type="submit" className="modal-btn">Login</button>
            <p>
              Don't have an account?{" "}
              <span className="link" onClick={() => setShowSignup(true)}>
                Sign Up
              </span>
            </p>
          </form>
        ) : (
          <form onSubmit={handleSignup}>
            <h2>Sign Up</h2>
            <input
              type="text"
              placeholder="Full Name"
              className="modal-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <input
              type="email"
              placeholder="Email"
              className="modal-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Password"
              className="modal-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button type="submit" className="modal-btn">Create Account</button>
            <p>
              Already have an account?{" "}
              <span className="link" onClick={() => setShowSignup(false)}>
                Login
              </span>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}

export default LoginModal;
