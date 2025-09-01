import React from 'react'
import "../Styles/coustom.css"
import { useNavigate } from 'react-router-dom';
function Coustom() {
  const navigate = useNavigate();

  return (
    <div>
        <section className="custom-deliverables">
  <h2>What You Will Get with a Custom Web App</h2>

  <div className="deliverable-section">
    <h3>Tailored Design & User Experience</h3>
    <p>A fully customized UI/UX built to match your unique idea or business process.</p>
    <ul>
      <li>Modern, responsive, and interactive design</li>
      <li>User-friendly navigation</li>
      <li>Custom branding & theme integration</li>
    </ul>
  </div>

  <div className="deliverable-section">
    <h3>Core Application Features</h3>
    <ul>
      <li>User Authentication (Login/Signup with roles)</li>
      <li>Custom Dashboard for users/admins</li>
      <li>Database integration for real data handling</li>
      <li>Forms, filters, and search functionalities</li>
      <li>Notifications & alerts (email or in-app)</li>
    </ul>
  </div>

  <div className="deliverable-section">
    <h3>Advanced Functionality</h3>
    <ul>
      <li>Role-based access (Admin, User, Manager)</li>
      <li>Real-time updates (using WebSockets or APIs)</li>
      <li>File upload & management</li>
      <li>Charts, reports, and analytics dashboard</li>
      <li>Integration with third-party APIs (payment, Google, etc.)</li>
    </ul>
  </div>

  <div className="deliverable-section">
    <h3>Scalability & Performance</h3>
    <p>Applications built for growth and performance.</p>
    <ul>
      <li>Secure, optimized codebase</li>
      <li>Cloud-ready deployment</li>
      <li>Database design for scalability</li>
    </ul>
  </div>

  <div className="deliverable-section">
    <h3>Deployment & Support</h3>
    <ul>
      <li>Hosting setup with domain & SSL</li>
      <li>Bug fixes & performance monitoring</li>
      <li>Post-launch support & updates</li>
    </ul>
    <h1>Start from 30,000TK</h1>
    <button onClick={() => navigate('/project')}>See Demo</button>
    <div>
      <button onClick={() => navigate('/form')}>Get Started</button>
    </div>
  </div>
</section>
    </div>
  )
}

export default Coustom