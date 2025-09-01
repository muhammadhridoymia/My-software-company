import React, { useState } from "react";
import "../Styles/Home.css";
import Portfolio from "../Conponent/Portfolio";
import Commerce from "../Conponent/e_commerce";
import Bussiness from "../Conponent/bussiness";
import Coustom from "../Conponent/Coustom";
import fortfolio from '../assets/protfolio.png';
import fortfolio2 from '../assets/portfolio2.jpeg';
import fortfolio3 from '../assets/portfolio3.webp';
import fortfolio4 from '../assets/protfolio4.png';
import bkashLogo from '../assets/bkash.webp';
import nogadLogo from '../assets/nogad.png';
import Rocket from '../assets/rocket.webp'
import Navbar from "../Conponent/Navbar";
import Process from "../Conponent/Process";
import bottom_banner from '../assets/banner.webp'
import { useNavigate } from "react-router-dom";


function Home() {
  const navigate = useNavigate();
  const [show, setShow] = useState(false);

  const ShowHandaler = () => {
    setShow((prev) => (prev === true ? false : true));
  };

  return (
    <div>
      {/** Navbar Section */}
      <div>
        <Navbar />
      </div>

      <div className="home-container">
        {/** Header Section */}
          <div className="header-content">
            <h3>We Build Modern Websites for Your Business</h3>
            <h2>Professional, Fast, Mobile-Friendly</h2>
            <button onClick={() => navigate("/project")}>Watch Our Projects</button>
          </div>

        {/* Our Services Section */}
        <div className="service-tag" id="services">
          <h1>Our Services</h1>
        </div>
        <div className="service">
          <div className="service-cart-box">
            {/** Portfolio website */}
            <div className="service-cart">
              <h2>Portfolio Websites</h2>
              <p>Showcase your skills or work professionally.</p>
              <button onClick={ShowHandaler}>{show ? "Hide Details" : "View Details"}</button>
              {show === true ? <Portfolio /> : ""}
            </div>

            <div className="service-cart">
              <h2>Business Websites</h2>
              <p>Perfect for small businesses, lawyers, restaurants.</p>
              <button onClick={ShowHandaler}>{show ? "Hide Details" : "View Details"}</button>
              {show === true ? <Bussiness /> : ""}
            </div>

            {/** E-commerce website */}
            <div className="service-cart">
              <h2>E-Commerce Websites</h2>
              <p>Sell your products online with payment integration.</p>
              <button onClick={ShowHandaler}>{show ? "Hide Details" : "View Details"}</button>
              {show === true ? <Commerce /> : ""}
            </div>

            <div className="service-cart">
              <h2>Custom Web Apps</h2>
              <p>Job portals, booking apps, or any special needs.</p>
              <button onClick={ShowHandaler}>{show ? "Hide Details" : "View Details"}</button>
              {show === true ? <Coustom /> : ""}
            </div>
          </div>
        </div>
        <Process/>

        {/** Demo Websites Section */}
        <div className="demo-website-tag">
          <h1>Demo Websites</h1>
        </div>

        <div className="demo-website-container">
          <div className="demo-website-box">
            <img src={fortfolio} alt="fortfolio img" />
          </div>
          <div className="demo-website-box">
            <img src={fortfolio2} alt="fortfolio img" />
          </div>
          <div className="demo-website-box">
            <img src={fortfolio3} alt="fortfolio img" />
          </div>
          <div className="demo-website-box">
            <img src={fortfolio4} alt="fortfolio img" />
          </div>
        </div>

          {/** Bottom Section */}
<div className="home-bottom-container" style={{ backgroundImage: `url(${bottom_banner})` }}>
  <p className="title">We Accept</p>
  <div className="payment-methods">
    <div className="bkash">
      <img src={bkashLogo} alt="Bkash Logo" />
    </div>
    <div className="bkash">
      <img src={nogadLogo} alt="Nogad Logo" />
    </div>
    <div className="bkash">
      <img src={Rocket} alt="Rocket Logo" />
    </div>
  </div>

  {/* Contact Info */}
  <div className="contact-info">
    <p>📞 +880 1234-567890</p>
    <p>📧 yourmail@gmail.com</p>
    <p>🌍 Dhaka, Bangladesh</p>
  </div>

  {/* Copyright */}
  <div className="footer-copy">
    <p>© {new Date().getFullYear()} Your Company Name. All Rights Reserved.</p>
  </div>
</div>

        
      </div>
    </div>
  );
}

export default Home;
