import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "./About.css";

function About() {
  const aboutRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (aboutRef.current) {
      observer.observe(aboutRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="about-section section-padding"  style={{ textDecoration: "none", background:"rgba(12, 13, 30, 0.94)",display:"block"}}>
      <div className="container" >
        <Link to="/about2" style={{ textDecoration: "none" }}>
          <h2 className="section-title">About Our Service <br/></h2>
        </Link>

        <div ref={aboutRef} className={`about-content ${visible ? "show" : ""}`}>
          <p>
            IP Tracker provides robust and accurate tools to identify geographical
            location, ISP, and crucial details associated with any IP address or domain.
          </p>

          <p>
            Designed for reliability and precision, our platform offers real-time data,
            enabling users to understand the origins and routes of online activity
            effortlessly.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;



