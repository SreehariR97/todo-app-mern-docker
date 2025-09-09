import React from 'react';
import './Header.css';

function Header({ stats }) {
  const { total, completed, active } = stats;

  return (
    <header className="header">
      <h1 className="header-title">
        <span className="gradient-text">✓ Todo App</span>
      </h1>
      <p className="header-subtitle">Organize your tasks efficiently</p>
      
      <div className="stats-container">
        <div className="stat">
          <span className="stat-value">{total}</span>
          <span className="stat-label">Total</span>
        </div>
        <div className="stat">
          <span className="stat-value active">{active}</span>
          <span className="stat-label">Active</span>
        </div>
        <div className="stat">
          <span className="stat-value completed">{completed}</span>
          <span className="stat-label">Done</span>
        </div>
      </div>
    </header>
  );
}

export default Header;
