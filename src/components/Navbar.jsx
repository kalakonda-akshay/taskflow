import React from 'react';
import { useAuth } from '../context/AuthContext';
import { getInitials } from '../utils/helpers';

function Navbar() {
  const { currentUser, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <div className="navbar-logo">
          <div className="navbar-logo-mark">TF</div>
          <span>TaskFlow</span>
        </div>

        {currentUser && (
          <div className="navbar-right">
            <div className="navbar-user">
              <div className="navbar-avatar">{getInitials(currentUser.name)}</div>
              <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
                {currentUser.name}
              </span>
            </div>
            <button className="navbar-logout" onClick={logout}>
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
