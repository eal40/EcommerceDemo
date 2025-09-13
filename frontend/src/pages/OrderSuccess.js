import React from 'react';
import { Link } from 'react-router-dom';
import './OrderSuccess.css';

const OrderSuccess = () => {
  return (
    <div className="order-success">
      <div className="success-content">
        <div className="success-icon">✓</div>
        <h1>Order Placed Successfully!</h1>
        <p>Thank you for your purchase. Your order has been confirmed.</p>
        <p>You will receive an email confirmation shortly.</p>

        <div className="success-actions">
          <Link to="/products" className="continue-shopping">
            Continue Shopping
          </Link>
          <Link to="/" className="back-home">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;