import React from 'react';
import { NavLink } from 'react-router-dom';

function Nav() {
  return (
    <nav className="main-nav" aria-label="Main Navigation">
      <div className="nav-links-container">
        <NavLink to="/" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>Home</NavLink>
        {/* Updated path to /booking to match your router */}
        <NavLink to="/booking" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>Reaservation</NavLink>
        <NavLink to="/menu" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>Menu</NavLink>
        <NavLink to="/about" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>About</NavLink>
      </div>
    </nav>
  );
}

export default Nav;