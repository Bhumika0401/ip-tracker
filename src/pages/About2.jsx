import React, { useEffect } from "react";
import "./About2.css";

function About2() {
  useEffect(() => {
    // Fade-in animations
    const fadeElements = document.querySelectorAll(".fade-in");
    const skillBars = document.querySelectorAll(".progress-fill");

    const handleScroll = () => {
      const triggerBottom = window.innerHeight * 0.85;

      fadeElements.forEach((el) => {
        const elTop = el.getBoundingClientRect().top;
        if (elTop < triggerBottom) {
          el.classList.add("visible");
        }
      });

      skillBars.forEach((bar) => {
        const barTop = bar.getBoundingClientRect().top;
        if (barTop < triggerBottom && !bar.dataset.animated) {
          bar.dataset.animated = "true";
          bar.style.width = bar.getAttribute("data-width");
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* HEADER */}
      <header id="about">
        <h1>About Us</h1>
        <p>We provide fast and accurate IP location tracking with advanced tools.</p>
      </header>

      {/* PROMO SECTION */}
      <section className="promo-section container fade-in">
        <div className="promo-content">
          <div className="promo-text">
            <h2>We Always Provide The Best IP Tracking</h2>
            <p>
              At IP Tracker, our mission is simple – to provide fast,
              accurate, and secure IP location services.
            </p>
            <p>
              Whether you're a business monitoring traffic or an individual
              securing your network, our tools are designed for you.
            </p>
          </div>

          <div className="image-section">
            <img
              src="https://images.sifted.eu/wp-content/uploads/2022/10/11145107/AI-investment.jpg"
              alt="Computer"
            />
          </div>
        </div>
      </section>

      {/* CARDS */}
      <section className="container-cards-container">
        <div className="card fade-in">
          <h2>Our Mission</h2>
          <p>To provide fast, reliable, and user-friendly IP tracking tools worldwide.</p>
        </div>

        <div className="card fade-in">
          <h2>Our Vision</h2>
          <p>To be the leading platform for accurate and secure IP tracking.</p>
        </div>

        <div className="card fade-in">
          <h2>Why Choose Us</h2>
          <p>Because we prioritize precision, privacy, and security at all levels.</p>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section className="skills-section fade-in">
        <h2>Our Skills</h2>
        <p>We focus on accuracy, performance, and security in every project.</p>

        <div className="skills-wrapper">

          <div className="skill-bar">
            <div className="skill-label">
              Data Privacy Protection <span>95%</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" data-width="95%"></div>
            </div>
          </div>

          <div className="skill-bar">
            <div className="skill-label">
              Top Security <span>90%</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" data-width="90%"></div>
            </div>
          </div>

          <div className="skill-bar">
            <div className="skill-label">
              Real Time Tracking <span>85%</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" data-width="85%"></div>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}

export default About2;
