import React from 'react'
import '../Styles/bussiness.css'
import { useNavigate } from 'react-router-dom'

function Bussiness() {
  const navigate = useNavigate();

  return (
    <div>
        <section className="business-deliverables">
  <h2>What You Will Get with a Business Website</h2>

  <div className="deliverable-section">
    <h3>Professional Design</h3>
    <p>A modern and trustworthy design to build client confidence.</p>
    <ul>
      <li>Clean, mobile-friendly responsive layout</li>
      <li>Corporate branding with your logo & colors</li>
      <li>Modern sections for About, Services, and Contact</li>
    </ul>
  </div>

  <div className="deliverable-section">
    <h3>Essential Pages</h3>
    <ul>
      <li>Home Page (overview of your company)</li>
      <li>About Us (history, mission, values)</li>
      <li>Services / Products Page</li>
      <li>Contact Page (form, email, phone, map)</li>
      <li>Blog / News (optional for updates)</li>
    </ul>
  </div>

  <div className="deliverable-section">
    <h3>Business Features</h3>
    <ul>
      <li>Contact forms with email notifications</li>
      <li>Google Maps integration</li>
      <li>Testimonials & Case Studies</li>
      <li>Team member showcase</li>
      <li>Social media integration</li>
    </ul>
  </div>

  <div className="deliverable-section">
    <h3>Admin & Content Management</h3>
    <p>Easy-to-use admin system to manage website content.</p>
    <ul>
      <li>Update text, images, and pages</li>
      <li>Add or edit services and blog posts</li>
      <li>Manage inquiries from contact forms</li>
    </ul>
  </div>

  <div className="deliverable-section">
    <h3>Hosting & Deployment</h3>
    <p>Website deployed with custom domain, SSL security, and optimized speed.</p>
  </div>

  <div className="deliverable-section">
    <h3>Optional Features</h3>
    <ul>
      <li>Multi-language support</li>
      <li>SEO Optimization for Google ranking</li>
      <li>Booking or Appointment System</li>
      <li>Chat Support Integration</li>
    </ul>
    <h1>Start from 2,990TK</h1>
    <button onClick={() => navigate('/project')}>See Demo</button>
    <div>
      <button onClick={() => navigate('/form')}>Get Started</button>
    </div>
  </div>
</section>
    </div>
  )
}

export default Bussiness