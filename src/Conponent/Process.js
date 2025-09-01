import React from "react";
import "../Styles/Process.css";

function Process() {
  return (
    <section className="process-page">
      <h2>How We Build Your Website</h2>
      <p>
        When you place an order with us, we follow a professional step-by-step
        process to make sure your website is modern, user-friendly, and ready
        for your business.
      </p>

      <div className="process-step">
        <h3>1. Planning & Requirement Collection</h3>
        <p>
          We talk with you to understand your business, goals, and what you
          expect from the website.
        </p>
        <ul>
          <li>Discuss design ideas and target audience</li>
          <li>Choose website type (Business, E-commerce, Portfolio, etc.)</li>
          <li>Set features and pages you need</li>
        </ul>
      </div>

      <div className="process-step">
        <h3>2. UI/UX Design</h3>
        <p>
          Our designers create the look and feel of your website before
          coding starts.
        </p>
        <ul>
          <li>Wireframes (basic layout of pages)</li>
          <li>UI design with colors, fonts, and branding</li>
          <li>User-friendly navigation and mobile responsiveness</li>
        </ul>
      </div>

      <div className="process-step">
        <h3>3. Development</h3>
        <p>
          After design approval, we convert the design into a real working
          website.
        </p>
        <ul>
          <li>Frontend coding (HTML, CSS, JavaScript, React, Next.js, etc.)</li>
          <li>Backend setup (Node.js, Express, PHP, Database if needed)</li>
          <li>Integration of forms, payment, or other features</li>
        </ul>
      </div>

      <div className="process-step">
        <h3>4. Testing & Review</h3>
        <p>
          We carefully test your website to make sure everything works smoothly.
        </p>
        <ul>
          <li>Mobile and desktop testing</li>
          <li>Fixing bugs or issues</li>
          <li>Performance optimization (fast loading)</li>
        </ul>
      </div>

      <div className="process-step">
        <h3>5. Deployment & Launch</h3>
        <p>
          Finally, we launch your website with your custom domain and secure it
          with SSL.
        </p>
        <ul>
          <li>Connect your domain</li>
          <li>Setup hosting & SSL security</li>
          <li>Go live for customers</li>
        </ul>
      </div>

      <div className="process-step">
        <h3>6. Support & Maintenance</h3>
        <p>
          After launch, we provide support and updates to keep your website
          running smoothly.
        </p>
      </div>
    </section>
  );
}

export default Process;
