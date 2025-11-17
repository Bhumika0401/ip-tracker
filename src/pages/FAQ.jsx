import React from "react";

function FAQ() {
  const faqs = [
    {
      question: "What is an IP Tracker?",
      answer: "It’s a tool that lets you find location and details of an IP address."
    },
    {
      question: "Which API is used here?",
      answer: "We’re using the free IPAPI service to fetch live IP data."
    },
    {
      question: "Is this project made with React?",
      answer: "Yes! It’s built using React, CSS, and HTML — perfect for a college project."
    },
    {
      question: "Can I track any IP?",
      answer: "Yes, but some IPs may not return all fields if they’re protected or private."
    }
  ];

  return (
    <section className="section-padding" style={{display:"block"}}>
      <h2 className="section-title">Frequently Asked Questions<br/></h2>
      <div className="faq-container container">
        {faqs.map((faq, index) => (
          <div key={index} className="faq-item">
            <h4>{faq.question}</h4>
            <p>{faq.answer}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FAQ;
