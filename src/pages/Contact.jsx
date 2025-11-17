import React from "react";
import "./Contact.css";

function Contact() {
  return (
    <div className="overlay">
      <div className="intro">
        <h1>Contact Us</h1>
        <p>
          Need help or have questions about your IP details? Reach out to us
          anytime — we're here to assist!
        </p>
      </div>

      <div className="container-contact">

        {/* LEFT SIDE — CONTACT INFO */}
        <div className="contact-info">
          <h3>Address</h3>
          <p>
            21/4 Netaji Subhash Road,  
            Kolkata, West Bengal – 700001  
            India
          </p>

          <h3>Phone</h3>
          <p>+91 98765 43210</p>

          <h3>Email</h3>
          <p>support@iptracker.in</p>
        </div>

        {/* RIGHT SIDE — FORM */}
        <div className="contact-form">
          <h2>Send Message</h2>
          <form>
            <input type="text" placeholder="Full Name" required />
            <input type="email" placeholder="Email" required />
            <textarea rows="5" placeholder="Type your Message..." required></textarea>
            <button type="submit">Send</button>
          </form>
        </div>

      </div>
    </div>
  );
}

export default Contact;
