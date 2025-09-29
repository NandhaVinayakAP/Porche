import React from 'react';
import '../styles/shop.css';

export default function About() {
  return (
    <div className="container">
      <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
        <h2>About Porsche Collection</h2>
        <p style={{ fontSize: '1.1rem', color: '#64748b', lineHeight: '1.6', marginBottom: '2rem' }}>
          Since 1931, Porsche has been synonymous with automotive excellence, engineering precision, and the relentless pursuit of performance.
        </p>

        <div style={{ background: '#f8fafc', padding: '2rem', borderRadius: '1rem', marginBottom: '2rem' }}>
          <h3 style={{ color: '#1e293b', marginBottom: '1rem' }}>Our Heritage</h3>
          <p style={{ color: '#64748b', lineHeight: '1.6' }}>
            What started as a small design office in Stuttgart, Germany, has evolved into one of the world's most prestigious automotive brands.
            Every Porsche vehicle embodies our founder's philosophy: "I couldn't find the car of my dreams, so I decided to build it myself."
          </p>
        </div>

        <div style={{ background: '#f8fafc', padding: '2rem', borderRadius: '1rem', marginBottom: '2rem' }}>
          <h3 style={{ color: '#1e293b', marginBottom: '1rem' }}>Engineering Excellence</h3>
          <p style={{ color: '#64748b', lineHeight: '1.6' }}>
            From the iconic 911 to our revolutionary all-electric Taycan, every Porsche is engineered to deliver an unparalleled driving experience.
            Our commitment to innovation, quality, and performance has made us a leader in the automotive industry for over 90 years.
          </p>
        </div>

        <div style={{ background: '#f8fafc', padding: '2rem', borderRadius: '1rem' }}>
          <h3 style={{ color: '#1e293b', marginBottom: '1rem' }}>Visit Our Showroom</h3>
          <p style={{ color: '#64748b', lineHeight: '1.6' }}>
            Experience the Porsche difference firsthand. Our expert team is ready to help you find the perfect vehicle that matches your lifestyle and driving passion.
            Contact us to schedule a private viewing or test drive of any model in our collection.
          </p>
        </div>
      </div>
    </div>
  );
}
