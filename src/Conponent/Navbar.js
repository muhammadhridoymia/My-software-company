import React from 'react'
import '../Styles/Navbar.css'
function Navbar() {
  return (
    <div className="navbar">
      <div className="navbar-logo">IT Farm</div>
      <div className="navbar-links">
        <a href="services">Services</a>
        <a href="about">About Us</a>
        <a href="contact">Contact</a>
      </div>
    </div>
  )
}

export default Navbar