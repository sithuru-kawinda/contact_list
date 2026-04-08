import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="home-container">
      <div className="home-content">
        <div className="home-header">
          <h1 className="home-title">📞 Contact Manager</h1>
          <p className="home-subtitle">Simple way to manage your contacts</p>
        </div>

        <div className="home-features">
          <div className="feature-card">
            <div className="feature-icon">📝</div>
            <h3>Easy to Use</h3>
            <p>Simple interface to add and manage your contacts</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔍</div>
            <h3>Search Contacts</h3>
            <p>Quickly find your contacts by name</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">✏️</div>
            <h3>Edit & Delete</h3>
            <p>Update or remove contacts anytime</p>
          </div>
        </div>

        <div className="home-buttons">
          {!user ? (
            <>
              <Link to="/login" className="btn-primary">Login</Link>
              <Link to="/register" className="btn-secondary">Register</Link>
            </>
          ) : (
            <Link to="/contacts" className="btn-primary">Go to Contacts</Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;