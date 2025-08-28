// components/Auth.jsx
import React, { useState } from 'react';

const Auth = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [isSignup, setIsSignup] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username.trim()) {
      setError('Username is required');
      return;
    }
    setError('');
    onLogin(username.trim());
  };

  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2>{isSignup ? 'Sign Up' : 'Login'}</h2>
        <input
          type="text"
          placeholder="Enter username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="auth-input"
        />
        {error && <div className="auth-error">{error}</div>}
        <button type="submit" className="auth-btn">
          {isSignup ? 'Sign Up' : 'Login'}
        </button>
        <div className="auth-toggle">
          {isSignup ? (
            <span>
              Already have an account?{' '}
              <button type="button" onClick={() => setIsSignup(false)} className="auth-link">Login</button>
            </span>
          ) : (
            <span>
              New user?{' '}
              <button type="button" onClick={() => setIsSignup(true)} className="auth-link">Sign Up</button>
            </span>
          )}
        </div>
      </form>
    </div>
  );
};

export default Auth;
