import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { selectCartTotal } from '../store/cartSlice';
import '../styles/shop.css';

export default function Checkout() {
  const total = useSelector(selectCartTotal);
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="container">
        <div style={{ textAlign: 'center', padding: '3rem 0' }}>
          <h2 style={{ color: '#1e293b', marginBottom: '1rem' }}>Thank You for Choosing Porsche!</h2>
          <p style={{ fontSize: '1.1rem', color: '#64748b', marginBottom: '2rem' }}>
            Your vehicle purchase has been confirmed. Our team will contact you shortly to arrange delivery and finalize the details.
          </p>
          <div style={{ background: '#f8fafc', padding: '2rem', borderRadius: '1rem', maxWidth: '500px', margin: '0 auto' }}>
            <h3 style={{ color: '#dc2626', marginBottom: '1rem' }}>Purchase Summary</h3>
            <p style={{ marginBottom: '0.5rem' }}>Total Investment: <strong>${total.toLocaleString()}</strong></p>
            <p style={{ fontSize: '0.9rem', color: '#64748b' }}>
              A confirmation email has been sent to your provided email address with all the details.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h2>Complete Your Porsche Purchase</h2>
        <p style={{ fontSize: '1.1rem', color: '#64748b' }}>
          Total Investment: <strong style={{ color: '#dc2626', fontSize: '1.25rem' }}>${total.toLocaleString()}</strong>
        </p>
      </div>

      <form className="form" onSubmit={onSubmit} style={{ maxWidth: '600px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem', padding: '1rem', background: '#f8fafc', borderRadius: '0.5rem' }}>
          <p style={{ margin: 0, fontSize: '0.9rem', color: '#64748b' }}>
            Please provide your information to complete this premium vehicle purchase.
          </p>
        </div>

        <div className="grid two">
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>First Name *</label>
            <input placeholder="Enter your first name" required />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Last Name *</label>
            <input placeholder="Enter your last name" required />
          </div>
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Email Address *</label>
          <input placeholder="your.email@example.com" type="email" required />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Phone Number *</label>
          <input placeholder="+1 (555) 123-4567" type="tel" required />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Delivery Address *</label>
          <input placeholder="Street address, city, state, ZIP code" required />
        </div>

        <div className="grid two">
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Preferred Contact Method</label>
            <select style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '0.5rem' }}>
              <option>Email</option>
              <option>Phone</option>
            </select>
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Financing Option</label>
            <select style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '0.5rem' }}>
              <option>Full Payment</option>
              <option>Porsche Financial Services</option>
              <option>Third-party Financing</option>
            </select>
          </div>
        </div>

        <div style={{ border: '1px solid #e5e7eb', borderRadius: '0.5rem', padding: '1rem', margin: '1.5rem 0', background: '#f8fafc' }}>
          <h4 style={{ margin: '0 0 0.5rem 0', color: '#1e293b' }}>Payment Information</h4>
          <p style={{ margin: 0, fontSize: '0.9rem', color: '#64748b' }}>
            Secure payment processing will be handled after we verify your information.
          </p>
        </div>

        <button
          className="btn btn-primary"
          type="submit"
          style={{ width: '100%', padding: '1rem', fontSize: '1.1rem', marginTop: '1rem' }}
        >
          Confirm Purchase - ${total.toLocaleString()}
        </button>

        <p style={{ textAlign: 'center', fontSize: '0.85rem', color: '#64748b', marginTop: '1rem' }}>
          By completing this purchase, you agree to our terms of service and privacy policy.
        </p>
      </form>
    </div>
  );
}
