import React from "react";
import "./App.css";

function Services() {
  const services = [
    { name: "Web Design", icon: "💻" },
    { name: "Graphic Design", icon: "🎨" },
    { name: "Web Apps", icon: "⚙️" },
    { name: "Ecommerce", icon: "🛒" },
  ];

  return (
    <section className="services">
      <h2>Our Services</h2>
      <div className="services-list">
        {services.map((service, index) => (
          <div className="service-card" key={index}>
            <span className="service-icon">{service.icon}</span>
            <h4>{service.name}</h4>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;
