import React, { useEffect, useState } from "react";
import Blog from "./Blog";
import "./Blog.css";
import About from "./About";
import Testimonials from "./Testimonials";
import Tracker2 from "./Tracker2";
import Pricing from "./Pricing";
import LoginModal from "./LoginModal";

function Home() {
  const [videoActive, setVideoActive] = useState(true);
  const [showLogin, setShowLogin] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setVideoActive(prev => !prev), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      {/* LOGIN POPUP */}
      {showLogin && <LoginModal onClose={() => setShowLogin(false)} />}

      {/* HERO SECTION */}
      <section id="home" className="hero-section">
        <video
          src="/assests/video1.mp4"
          autoPlay
          muted
          loop
          className={`hero-video ${videoActive ? "active" : ""}`}
        />
        <div className="hero-overlay"></div>

        <div className="hero-content">
          <h1>Track Any IP Address Instantly</h1>
          <a href="#tracker" className="btn btn-primary">
            Try Now →
          </a>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <About />

      {/* TRACKER SECTION */}
      <section
        id="tracker"
        className="tracker-section"
        style={{ backgroundColor: "rgba(15, 15, 16, 0.57)" }}
      >
        <Tracker2 />
      </section>

      {/* BLOG */}
      <section id="blog" className="blog-section">
        <h2>Latest Blog Posts</h2>
        <Blog />
      </section>

      {/* FAQ SECTION */}
      <section
        id="faq"
        className="section-padding"
        style={{ backgroundColor: "rgba(10, 10, 12, 0.57)" }}
      >
        <div className="container">
          <h2 className="section-title">Frequently Asked Questions</h2>

          <div className="faq-item">
            <input type="checkbox" id="q1" />
            <label htmlFor="q1" className="faq-question">
              What is an IP address?
            </label>
            <div className="faq-answer">
              An IP address is a unique identifier assigned to every device on
              a network.
            </div>
          </div>

          <div className="faq-item">
            <input type="checkbox" id="q2" />
            <label htmlFor="q2" className="faq-question">
              Can I track someone's exact location?
            </label>
            <div className="faq-answer">
              No, only approximate location is allowed due to privacy laws.
            </div>
          </div>

          <div className="faq-item">
            <input type="checkbox" id="q3" />
            <label htmlFor="q3" className="faq-question">
              Is IP tracking legal?
            </label>
            <div className="faq-answer">
              Yes, as long as you follow privacy regulations.
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <Testimonials />

      {/* PRICING */}
      <Pricing />

      {/* JOIN SECTION */}
      <section className="join" style={{ fontFamily: "Kode Mono, monospace" }}>
        <div className="jjoin">
          <span>
            <h3>Join in for more updates</h3>
            <br />
            <input
              type="email"
              placeholder="Email Address"
              style={{
                height: "30px",
                width: "300px",
                backgroundColor: "aliceblue",
                opacity: 0.5,
                border: "none",
                borderRadius: "30px",
                color: "rgb(11, 99, 176)",
                paddingLeft: "15px",
              }}
            />
            <br />
            <button>Subscribe</button>
          </span>
        </div>
      </section>
    </>
  );
}

export default Home;
