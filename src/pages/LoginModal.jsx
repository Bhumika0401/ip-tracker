
import React, { useState, useEffect } from "react";
import Swal from "sweetalert2";
import "./LoginModal.css";

function LoginModal({ onClose }) {
  const [showSignup, setShowSignup] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  useEffect(() => {
    setName("");
    setEmail("");
    setPassword("");
  }, [showSignup]);

  // -----------------------
  // LOGIN FUNCTION
  // -----------------------
  const handleLogin = (e) => {
    e.preventDefault();
    let users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find((u) => u.email === email && u.password === password);
    if (user) {
      Swal.fire({
        icon: "success",
        title: "Login Successful!",
        text: `Welcome back, ${user.name}!`,
      });

      onClose();
    } else {
      Swal.fire({
        icon: "error",
        title: "Invalid Login",
        text: "Incorrect email or password.",
      });
    }
  };

  // -----------------------
  // SIGNUP FUNCTION
  // -----------------------
  const handleSignup = (e) => {
    e.preventDefault();

    let users = JSON.parse(localStorage.getItem("users")) || [];

    
    if (users.some((u) => u.email === email)) {
      Swal.fire({
        icon: "warning",
        title: "Email Already Registered!",
      });
      return;
    }

    const newUser = {
      name,
      email,
      password,
    };

    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    Swal.fire({
      icon: "success",
      title: "Account Created!",
      text: `Welcome, ${name}! Your account has been created.`,
    });

    setShowSignup(false); 
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <span className="close-btn" onClick={onClose}>✖</span>

        {/* ---------------- LOGIN ---------------- */}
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
          /* ---------------- SIGNUP ---------------- */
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
