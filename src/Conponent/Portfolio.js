
import React from 'react'
import '../Styles/Portfolio.css'
import { useNavigate } from 'react-router-dom'


function Portfolio() {
  const navigate = useNavigate();

  return (
    <div>
        <section className="portfolio-deliverables">
  <h2>What You Will Get with a Portfolio Website</h2>

  <ul className="deliverables-list">
    <li>
      <strong>Custom Design:</strong> Clean, modern, and mobile-friendly design.
      <ul>
        <li>About Me / About Company</li>
        <li>Skills or Services</li>
        <li>Work / Project Gallery</li>
        <li>Testimonials (optional)</li>
        <li>Contact Form</li>
      </ul>
    </li>

    <li>
      <strong>Responsive Layout:</strong> Works on phones, tablets, and desktop with smooth navigation and fast loading.
    </li>

    <li>
      <strong>Content Management:</strong> Client can update their projects or work easily.
      <ul>
        <li>Simple admin panel (if you build one)</li>
        <li>Or integrate a Headless CMS (Strapi, WordPress backend)</li>
      </ul>
    </li>

    <li>
      <strong>Hosting & Deployment:</strong> Deploy the site on Vercel, Netlify, or Firebase. Includes client domain setup.
    </li>

    <li>
      <strong>Optional Features:</strong>
      <ul>
        <li>Downloadable resume (PDF)</li>
        <li>Contact form connected to email or WhatsApp</li>
        <li>Light animations or transitions for modern look</li>
      </ul>
    </li>
  </ul>
  <h1>Start from 2,990TK </h1>
  <button onClick={() => navigate('/project')}>See Demo</button>
  <div>
    <button onClick={() => navigate('/form')}>Get Started</button>
  </div>
</section>
    </div>
  )
}

export default Portfolio