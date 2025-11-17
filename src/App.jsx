import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";

import Home from "./pages/Home";
import Tracker from "./pages/Tracker2";
import About from "./pages/About";
import Testimonials from "./pages/Testimonials";
import Contact from "./pages/Contact";
import FAQ from "./pages/FAQ";
import Pricing from "./pages/Pricing";
import Blog from "./pages/Blog";
import About2 from "./pages/About2";
import LoginModal from "./pages/Login";   // modal popup
import UserDashboard from "./pages/UserDashboard";
import Register from "./pages/Register";

import "./App.css";

function App() {
  const [showLogin, setShowLogin] = useState(false);

  return (
    <Router>
      <div className="App">

        {/* NAVBAR (One time only) */}
        <Navbar onLoginClick={() => setShowLogin(true)} />

        {/* LOGIN POPUP */}
        {showLogin && <LoginModal onClose={() => setShowLogin(false)} />}

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tracker" element={<Tracker />} />
          <Route path="/about" element={<About />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/about2" element={<About2 />} />
          <Route path="/dashboard" element={<UserDashboard />} />
          <Route path="/register" element={<Register />} />
        </Routes>

        {/* FOOTER (One time only) */}
        <Footer />

      </div>
    </Router>
  );
}

export default App;
