import React from 'react';
import { useParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { selectProductById } from '../store/productsSlice';
import { addToCart } from '../store/cartSlice';
import '../styles/shop.css';

export default function ProductDetails() {
  const { id } = useParams();
  const product = useSelector(selectProductById(id));
  const dispatch = useDispatch();

  if (!product) {
    return (
      <div className="container">
        <p style={{ textAlign: 'center', fontSize: '1.2rem', color: '#64748b' }}>
          Vehicle not found.
        </p>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="product-details">
        <img src={product.image} alt={product.name} />
        <div>
          <h2>{product.name}</h2>
          <p className="muted" style={{ fontSize: '1.5rem', fontWeight: '600', color: '#dc2626', marginBottom: '1rem' }}>
            ${product.price.toLocaleString()}
          </p>
          <p style={{ fontSize: '1.1rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>
            {product.description}
          </p>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <button
              className="btn btn-primary"
              onClick={() => dispatch(addToCart(product))}
              style={{ padding: '0.75rem 2rem', fontSize: '1.1rem' }}
            >
              Add to Cart
            </button>
            <a href="/products" className="btn btn-outline" style={{ padding: '0.75rem 2rem', fontSize: '1.1rem' }}>
              Back to Collection
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
