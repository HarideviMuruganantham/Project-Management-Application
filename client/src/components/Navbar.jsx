import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Navbar({ user, onLogout }){
  const navigate = useNavigate();
  const logout = ()=>{ onLogout(); navigate('/login'); };
  return (
    <nav className="navbar">
      <div className="brand"><Link to="/">CollabFlow</Link></div>
      <div className="nav-actions">
        {user ? (
          <>
            <span className="user">{user.name}</span>
            <button onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
