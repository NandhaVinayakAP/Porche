import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectProducts } from '../store/productsSlice';
import { addToCart } from '../store/cartSlice';
import '../styles/shop.css';
import { Link } from 'react-router-dom';

export default function Products() {
  const products = useSelector(selectProducts);
  const dispatch = useDispatch();

  return (
    <div className="container">
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h1>Our Porsche Collection</h1>
        <p>Discover precision engineering and legendary performance in every vehicle.</p>
      </div>

      <div className="grid">
        {products.map(p => (
          <div key={p.id} className="card">
            <img src={p.image} alt={p.name} />
            <div className="card-body">
              <h3>{p.name}</h3>
              <p className="muted" style={{ fontSize: '1.25rem', fontWeight: '600', color: '#dc2626' }}>
                ${p.price.toLocaleString()}
              </p>
              <p style={{ fontSize: '0.9rem', lineHeight: '1.4' }}>{p.description}</p>
              <div className="row" style={{ marginTop: '1rem' }}>
                <button className="btn" onClick={() => dispatch(addToCart(p))}>Add to Cart</button>
                <Link className="btn btn-outline" to={`/products/${p.id}`}>View Details</Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
