import React from "react";
import "../Styles/Services.css";

function Services() {
  const services = [
    {
      title: "Web Development",
      description: "Modern, responsive, and SEO-friendly websites using React, Next.js, and Node.js.",
      icon: "💻",
    },
    {
      title: "Mobile App Development",
      description: "Native and cross-platform mobile apps built with Kotlin, Java, and React Native.",
      icon: "📱",
    },
    {
      title: "Cloud & API Integration",
      description: "Secure and scalable solutions with Firebase, Google Cloud, and AWS.",
      icon: "☁️",
    },
    {
      title: "E-Commerce Solutions",
      description: "Custom online stores with secure payment integration and user-friendly design.",
      icon: "🛍️",
    },
    {
      title: "Game Development",
      description: "Immersive 2D/3D gaming experiences using Unity and Unreal Engine.",
      icon: "🎮",
    },
    {
      title: "Custom Software",
      description: "Tailor-made business software to improve efficiency and automation.",
      icon: "⚙️",
    },
  ];

  return (
    <div className="services-container">
      <div className="services-header">
        <h1>Our Services</h1>
        <p>We provide a wide range of software solutions to help your business grow.</p>
      </div>

      <div className="services-grid">
        {services.map((service, index) => (
          <div className="service-card" key={index}>
            <div className="service-icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>

      <div className="services-footer">
        <h2>Ready to Start Your Project?</h2>
        <p>Let’s bring your idea to life with our expertise.</p>
        <button className="services-btn">Contact Us</button>
      </div>
    </div>
  );
}

export default Services;
