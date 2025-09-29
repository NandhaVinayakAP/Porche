import React from 'react';
import { NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectCartCount } from '../store/cartSlice';
import '../styles/shop.css';

export default function Navbar() {
  const count = useSelector(selectCartCount);
  return (
    <header className="shop-header">
      <div className="container">
        <NavLink to="/" className="brand">Porsche Collection</NavLink>
        <nav>
          <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : undefined}>Home</NavLink>
          <NavLink to="/products" className={({ isActive }) => isActive ? 'active' : undefined}>Vehicles</NavLink>
          <NavLink to="/about" className={({ isActive }) => isActive ? 'active' : undefined}>About</NavLink>
          <NavLink to="/cart" className={({ isActive }) => isActive ? 'active' : undefined}>Cart ({count})</NavLink>
          <NavLink to="/checkout" className={({ isActive }) => `btn btn-primary${isActive ? ' active' : ''}`}>Purchase</NavLink>
        </nav>
      </div>
    </header>
  );
}
