import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/shop.css';

export default function Home() {
  return (
    <div className="container">
      <section className="hero">
        <h1>Experience Porsche Excellence</h1>
        <p>Discover our premium collection of Porsche vehicles, where German engineering meets unparalleled performance and luxury.</p>
        <Link to="/products" className="btn btn-primary">Explore Our Collection</Link>
      </section>

      <section className="featured-cars">
        <h2>Featured Vehicles</h2>
        <div className="featured-grid">
          <div className="featured-item">
            <img src="/shop/646ED7CDD4DF4060A4823F3A9DB8DA22_97CB2E119D8749C19004EC939CD09E96_CZ25W01IX0010911-carrera-side.avif" alt="Porsche 911" />
            <h3>Porsche 911 Carrera</h3>
            <p>The iconic sports car that defines automotive excellence.</p>
          </div>
          <div className="featured-item">
            <img src="/shop/CD4764533C824EF4AFD953F2CA0537A9_4DF7E0D5F2F8424F8BA2FB06447A4EB4_CY24J5BIX0010-cayenne-side.avif" alt="Porsche Cayenne" />
            <h3>Porsche Cayenne</h3>
            <p>Luxury SUV with sports car performance and everyday practicality.</p>
          </div>
          <div className="featured-item">
            <img src="/shop/8BEAA9C5AB93489C8F2415AE4C9329F1_E6EBE63671454993B0EE5F266B68893B_TA24Q3BIX0011-taycan-front.avif" alt="Porsche Taycan" />
            <h3>Porsche Taycan</h3>
            <p>The future of driving - all-electric performance and innovation.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
