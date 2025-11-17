import React, { useEffect, useRef, useState } from "react";
import "./Testimonials.css";


function Testimonials() {
  const testimonials = [
    { quote: "Incredibly accurate and fast! This tool has become indispensable for my work.", author: "Jane Doe" },
    { quote: "Clean UI, super smooth, and very informative. Amazing tool!", author: "John Smith" },
    { quote: "Love the animations and clarity. Feels premium to use!", author: "Arjun Mehta" },
    { quote: "Best IP tracker UI online. Simple but powerful.", author: "Sofia Lee" },
    { quote: "Fast, beautiful, and extremely helpful for developers.", author: "Emily White" },
  ];

  const [visibleCards, setVisibleCards] = useState(3);
  const [index, setIndex] = useState(0);

  // Detect screen size changes
  useEffect(() => {
    const updateVisibility = () => {
      if (window.innerWidth <= 600) setVisibleCards(1);
      else if (window.innerWidth <= 900) setVisibleCards(2);
      else setVisibleCards(3);
    };

    updateVisibility();
    window.addEventListener("resize", updateVisibility);

    return () => window.removeEventListener("resize", updateVisibility);
  }, []);

  // Auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  // Calculate how much to shift
  const translateX = -(index * (100 / visibleCards));

  return (
    <section id="testimonials" className="testimonials-section section-padding">
      <div className="container">
        <h2 className="section-title">What Our Users Say</h2>

        <div className="testimonial-wrapper">
          <div
            className="testimonial-track"
            style={{ transform: `translateX(${translateX}%)` }}
          >
            {testimonials.map((t, i) => (
              <div
                className="testimonial-card"
                style={{ flex: `0 0 ${100 / visibleCards}%` }}
                key={i}
              >
                <p className="quote">"{t.quote}"</p>
                <p className="author">- {t.author}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
