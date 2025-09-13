import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStripe, useElements, CardElement } from '@stripe/react-stripe-js';
import { useCart } from '../context/CartContext';
import { paymentsAPI } from '../services/api';
import './Checkout.css';

const Checkout = () => {
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();
  const { cart, clearCart } = useCart();

  const [loading, setLoading] = useState(false);
  const [clientSecret, setClientSecret] = useState('');
  const [shippingAddress, setShippingAddress] = useState({
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: ''
  });

  useEffect(() => {
    if (cart.items.length === 0) {
      navigate('/cart');
      return;
    }

    const createPaymentIntent = async () => {
      try {
        const response = await paymentsAPI.createPaymentIntent();
        setClientSecret(response.data.clientSecret);
      } catch (error) {
        console.error('Error creating payment intent:', error);
        alert('Error initializing payment');
      }
    };

    createPaymentIntent();
  }, [cart.items.length, navigate]);

  const handleAddressChange = (e) => {
    setShippingAddress({
      ...shippingAddress,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Demo mode - simulate payment without real Stripe
    const isDemoMode = !process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY ||
                      process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY.includes('test') ||
                      process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY.includes('your');

    if (isDemoMode) {
      // Demo mode: simulate successful payment
      setLoading(true);
      setTimeout(async () => {
        try {
          // Create a mock payment intent ID for demo
          const mockPaymentIntentId = `demo_pi_${Date.now()}`;

          await paymentsAPI.confirmPayment({
            paymentIntentId: mockPaymentIntentId,
            shippingAddress
          });

          clearCart();
          navigate('/order-success');
        } catch (error) {
          console.error('Demo payment error:', error);
          alert('Demo payment failed - please check backend connection');
        }
        setLoading(false);
      }, 2000); // Simulate processing time
      return;
    }

    // Real Stripe payment
    if (!stripe || !elements) {
      return;
    }

    setLoading(true);

    try {
      const { error, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement),
          billing_details: {
            address: {
              line1: shippingAddress.street,
              city: shippingAddress.city,
              state: shippingAddress.state,
              postal_code: shippingAddress.zipCode,
              country: shippingAddress.country
            }
          }
        }
      });

      if (error) {
        alert(`Payment failed: ${error.message}`);
      } else if (paymentIntent.status === 'succeeded') {
        // Confirm order
        await paymentsAPI.confirmPayment({
          paymentIntentId: paymentIntent.id,
          shippingAddress
        });

        clearCart();
        navigate('/order-success');
      }
    } catch (error) {
      console.error('Payment error:', error);
      alert('Payment failed');
    }

    setLoading(false);
  };

  const cardStyle = {
    style: {
      base: {
        fontSize: '16px',
        color: '#424770',
        '::placeholder': {
          color: '#aab7c4',
        },
      },
      invalid: {
        color: '#9e2146',
      },
    },
  };

  if (cart.items.length === 0) {
    return null;
  }

  return (
    <div className="checkout">
      <h1>Checkout</h1>

      <div className="checkout-content">
        <div className="order-summary">
          <h2>Order Summary</h2>
          <div className="order-items">
            {cart.items.map(item => (
              <div key={item.product._id} className="order-item">
                <img src={item.product.image} alt={item.product.name} />
                <div className="item-details">
                  <h3>{item.product.name}</h3>
                  <p>Quantity: {item.quantity}</p>
                  <p>${(item.product.price * item.quantity).toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="order-total">
            <strong>Total: ${cart.total.toFixed(2)}</strong>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="checkout-form">
          <h2>Shipping Address</h2>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="street">Street Address</label>
              <input
                type="text"
                id="street"
                name="street"
                value={shippingAddress.street}
                onChange={handleAddressChange}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="city">City</label>
              <input
                type="text"
                id="city"
                name="city"
                value={shippingAddress.city}
                onChange={handleAddressChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="state">State</label>
              <input
                type="text"
                id="state"
                name="state"
                value={shippingAddress.state}
                onChange={handleAddressChange}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="zipCode">ZIP Code</label>
              <input
                type="text"
                id="zipCode"
                name="zipCode"
                value={shippingAddress.zipCode}
                onChange={handleAddressChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="country">Country</label>
              <input
                type="text"
                id="country"
                name="country"
                value={shippingAddress.country}
                onChange={handleAddressChange}
                required
              />
            </div>
          </div>

          <h2>Payment Information</h2>
          <div className="card-element">
            <CardElement options={cardStyle} />
          </div>

          <button
            type="submit"
            disabled={!stripe || loading}
            className="pay-button"
          >
            {loading ? 'Processing...' : `Pay $${cart.total.toFixed(2)}`}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Checkout;