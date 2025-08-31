import React, { useState } from "react";
import "../Styles/Form.css";

function OrderForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    product: "",
    quantity: 1,
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Order Submitted:", formData);
    alert("✅ Thank you! Your order has been placed.");
    setFormData({
      name: "",
      email: "",
      phone: "",
      product: "",
      quantity: 1,
      message: "",
    });
  };

  return (
    <div className="order-form-container">
      <h2>Place Your Order</h2>
      <form onSubmit={handleSubmit} className="order-form">
        <label>
          Name:
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Email:
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Phone:
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Select Product:
          <select
            name="product"
            value={formData.product}
            onChange={handleChange}
            required
          >
            <option value="">-- Choose a product --</option>
            <option value="Portfolio Website">Portfolio Website</option>
            <option value="Business Website">Business Website</option>
            <option value="E-Commerce Website">E-Commerce Website</option>
            <option value="Custom Web App">Custom Web App</option>
          </select>
        </label>

        <label>
          Quantity:
          <input
            type="number"
            name="quantity"
            value={formData.quantity}
            min="1"
            onChange={handleChange}
          />
        </label>

        <label>
          Extra Notes:
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Any special requests?"
          />
        </label>

        <button type="submit">Submit Order</button>
      </form>
    </div>
  );
}

export default OrderForm;
