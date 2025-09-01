import React from "react";
import "../Styles/About.css";
import { useNavigate } from "react-router-dom";

function AboutUs() {
  const navigate = useNavigate();

  return (
    <div className="about-container">
      {/* Header Section */}
      <div className="about-header">
        <h1>About Us</h1>
        <p>Building software solutions that empower businesses worldwide.</p>
      </div>


      <div className="info-container">
      {/* Company Info */}
      <div className="about-section">
        <h2>Who We Are</h2>
        <p>
          We are a passionate software development company based in Bangladesh,
          delivering world-class web, mobile, and cloud solutions. Our mission is
          to help businesses grow through innovative technology and reliable
          services.
        </p>
      </div>

      {/* Mission & Vision */}
      <div className="about-section">
        <h2>Our Mission</h2>
        <p>
          To create smart, scalable, and user-friendly software that solves
          real-world problems and drives success for our clients.
        </p>
        <h2>Our Vision</h2>
        <p>
          To become a leading software company recognized globally for
          excellence, creativity, and customer satisfaction.
        </p>
      </div>

      {/* Services */}
      <div className="about-section">
        <h2>What We Do</h2>
        <ul>
          <li>💻 Web Development (React, Next.js, Node.js, MongoDB)</li>
          <li>📱 Mobile Apps (Android, iOS, React Native, Kotlin)</li>
          <li>☁️ Cloud & API Integration (Firebase, Google Cloud, AWS)</li>
          <li>🛍️ E-Commerce Solutions</li>
          <li>🎮 Game Development (Unity, Unreal)</li>
        </ul>
      </div>

      {/* Why Choose Us */}
      <div className="about-section">
        <h2>Why Choose Us?</h2>
        <ul>
          <li>Skilled and passionate team</li>
          <li>Customized solutions for every client</li>
          <li> Affordable pricing and transparent process</li>
          <li> On-time project delivery</li>
          <li>Strong after-sales support</li>
        </ul>
      </div>

      {/* CTA */}
      <div className="about-footer">
        <h2>Let’s Work Together!</h2>
        <p>
          Ready to start your project? Contact us today and let’s build something amazing.
        </p>
        <button onClick={() => navigate('/contact')} className="about-btn">Contact Us</button>
      </div>
      </div>
    </div>
  );
}

export default AboutUs;
