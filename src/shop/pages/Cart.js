import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { selectCartList, selectCartTotal, removeFromCart, updateQty, clearCart } from '../store/cartSlice';
import '../styles/shop.css';
import { Link } from 'react-router-dom';

export default function Cart() {
  const items = useSelector(selectCartList);
  const total = useSelector(selectCartTotal);
  const dispatch = useDispatch();

  return (
    <div className="container">
      <h2>Your Selected Vehicles</h2>
      {items.length === 0 && (
        <p style={{ textAlign: 'center', fontSize: '1.1rem', color: '#64748b', margin: '2rem 0' }}>
          Your cart is empty. <Link to="/products" style={{ color: '#dc2626', textDecoration: 'none' }}>Browse our collection</Link> to find your perfect Porsche.
        </p>
      )}
      {items.map(({ product, qty }) => (
        <div key={product.id} className="cart-row">
          <img src={product.image} alt={product.name} />
          <div className="grow">
            <h4>{product.name}</h4>
            <p className="muted">${product.price.toLocaleString()}</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.9rem', color: '#64748b' }}>Qty:</label>
            <input
              type="number"
              min="1"
              value={qty}
              onChange={(e) => dispatch(updateQty({ id: product.id, qty: Number(e.target.value) }))}
              style={{ width: '60px', padding: '0.25rem' }}
            />
          </div>
          <button className="btn btn-outline" onClick={() => dispatch(removeFromCart(product.id))}>
            Remove
          </button>
        </div>
      ))}
      {items.length > 0 && (
        <>
          <div className="cart-total">
            <span>Total Investment:</span>
            <strong>${total.toLocaleString()}</strong>
          </div>
          <div className="row" style={{ marginTop: '1.5rem' }}>
            <Link className="btn btn-outline" to="/products">Continue Shopping</Link>
            <Link className="btn btn-primary" to="/checkout">Proceed to Purchase</Link>
            <button className="btn" onClick={() => dispatch(clearCart())}>Clear Cart</button>
          </div>
        </>
      )}
    </div>
  );
}
