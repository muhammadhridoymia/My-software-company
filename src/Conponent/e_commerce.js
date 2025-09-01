import React from 'react'
import '../Styles/e_commerce.css'
import { useNavigate } from 'react-router-dom';



function Commerce() {
  const navigate = useNavigate();

  return (
    <div>
        <section className="ecommerce-deliverables">
  <h2>What You Will Get with an E-Commerce Website</h2>

  <div className="deliverable-section">
    <h3>Modern & Attractive Design</h3>
    <p>A clean, mobile-friendly design focused on sales conversion.</p>
    <ul>
      <li>Home Page with Featured Products</li>
      <li>Category & Subcategory Pages</li>
      <li>Product Details Page</li>
      <li>Shopping Cart & Checkout</li>
    </ul>
  </div>

  <div className="deliverable-section">
    <h3>Shopping & Payments</h3>
    <p>Smooth buying experience with secure checkout.</p>
    <ul>
      <li>Add to Cart & Wishlist</li>
      <li>Cash on Delivery (COD)</li>
      <li>Online Payment Integration (Stripe, SSLCommerz, PayPal etc.)</li>
    </ul>
  </div>

  <div className="deliverable-section">
    <h3>User Accounts</h3>
    <ul>
      <li>Customer login & signup</li>
      <li>Order history & tracking</li>
      <li>Profile management</li>
    </ul>
  </div>

  <div className="deliverable-section">
    <h3>Admin Panel</h3>
    <ul>
      <li>Manage products, categories, stock & orders</li>
      <li>Track sales and customers</li>
      <li>Discounts, offers, and coupon codes</li>
    </ul>
  </div>

  <div className="deliverable-section">
    <h3>Hosting & Deployment</h3>
    <p>Website deployed on Vercel, Netlify, or private server with custom domain setup.</p>
  </div>

  <div className="deliverable-section">
    <h3>Optional Features</h3>
    <ul>
      <li>Search & Filters for products</li>
      <li>Multi-language / Multi-currency support</li>
      <li>SEO Optimization</li>
      <li>Push Notifications (for app integration)</li>
    </ul>
    <h1>Start from 5,000TK</h1>
    <button onClick={() => navigate('/project')}>See Demo</button>
    <div>
      <button onClick={()=>navigate('/form')}>Get Started</button>
    </div>
  </div>
</section>
    </div>
  )
}

export default Commerce