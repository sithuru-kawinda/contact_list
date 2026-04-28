import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [passwordErrors, setPasswordErrors] = useState([]);
  const { register } = useAuth();
  const navigate = useNavigate();

  // Comprehensive password validation
  const validatePassword = (password) => {
    const errors = [];
    
    if (password.length < 8) {
      errors.push('At least 8 characters');
    }
    if (!/[A-Z]/.test(password)) {
      errors.push('At least one uppercase letter');
    }
    if (!/[0-9]/.test(password)) {
      errors.push('At least one number');
    }
    if (!/[!@#~$%^&*()_+{}":;'?/>.<,|\\[\]\\=-]/.test(password)) {
      errors.push('At least one special character');
    }
    
    return errors;
  };

  const handlePasswordChange = (e) => {
    const newPassword = e.target.value;
    setPassword(newPassword);
    setPasswordErrors(validatePassword(newPassword));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate password before submission
    if (passwordErrors.length > 0) {
      toast.error('Please meet all password requirements');
      return;
    }
    
    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    
    setLoading(true);
    try {
      await register(name, email, password);
      toast.success('Registration successful! Please login.');
      navigate('/login');
    } catch (error) {
      const errorMessage = error.response?.data || 'Registration failed';
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const isPasswordValid = passwordErrors.length === 0 && password.length > 0;
  const passwordsMatch = password === confirmPassword && password.length > 0;

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>📝 Register</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name *</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              placeholder="Enter your full name"
            />
          </div>
          
          <div className="form-group">
            <label>Email *</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="your@email.com"
            />
          </div>
          
          <div className="form-group">
            <label>Password *</label>
            <input
              type="password"
              value={password}
              onChange={handlePasswordChange}
              required
              className={passwordErrors.length > 0 ? 'error-input' : (password.length > 0 ? 'valid-input' : '')}
            />
            
            {/* Password requirements list */}
            {password.length > 0 && (
              <div className="password-requirements">
                <p className="requirements-title">Password must contain:</p>
                <ul>
                  <li className={password.length >= 8 ? 'requirement-met' : 'requirement-unmet'}>
                    {password.length >= 8 ? '✓' : '○'} At least 8 characters
                  </li>
                  <li className={/[A-Z]/.test(password) ? 'requirement-met' : 'requirement-unmet'}>
                    {/[A-Z]/.test(password) ? '✓' : '○'} At least one uppercase letter
                  </li>
                  <li className={/[0-9]/.test(password) ? 'requirement-met' : 'requirement-unmet'}>
                    {/[0-9]/.test(password) ? '✓' : '○'} At least one number
                  </li>
                  <li className={/[!@#~$%^&*()_+{}":;'?/>.<,|\\[\]\\=-]/.test(password) ? 'requirement-met' : 'requirement-unmet'}>
                    {/[!@#~$%^&*()_+{}":;'?/>.<,|\\[\]\\=-]/.test(password) ? '✓' : '○'} At least one special character
                  </li>
                </ul>
              </div>
            )}
          </div>
          
          <div className="form-group">
            <label>Confirm Password *</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              className={confirmPassword && !passwordsMatch ? 'error-input' : (passwordsMatch && confirmPassword ? 'valid-input' : '')}
            />
            {confirmPassword && !passwordsMatch && (
              <div className="error-text">Passwords do not match</div>
            )}
            {passwordsMatch && confirmPassword && (
              <div className="success-text">✓ Passwords match</div>
            )}
          </div>
          
          <button 
            type="submit" 
            className="auth-btn" 
            disabled={loading || !isPasswordValid || !passwordsMatch || !name || !email}
          >
            {loading ? 'Registering...' : 'Register'}
          </button>
        </form>
        <div className="auth-link">
          Already have an account? <Link to="/login">Login</Link>
        </div>
      </div>
    </div>
  );
};

export default Register;