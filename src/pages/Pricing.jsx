import React from "react";

function Pricing() {
  const plans = [
    { name: "Free", price: "₹0", features: ["5 requests/day", "Basic data", "No login needed"] },
    { name: "Pro", price: "₹199", features: ["Unlimited requests", "Faster API", "Detailed ISP info"] },
    { name: "Enterprise", price: "₹499", features: ["Priority access", "Team support", "Custom dashboard"] },
  ];

  return (
    <section className="section-padding" >
      <h2 className="section-title">Pricing Plans</h2>
      <div className="pricing-grid container" style={{display:"flex"}}>
        {plans.map((plan, i) => (
          <div key={i} className="pricing-card">
            <h3>{plan.name}</h3>
            <h4>{plan.price}</h4>
            <ul>
              {plan.features.map((f, idx) => (
                <li key={idx}>{f}</li>
              ))}
            </ul>
            <button className="btn btn-primary">Choose {plan.name}</button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Pricing;
