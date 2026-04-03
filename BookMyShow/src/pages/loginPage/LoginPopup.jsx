import React, { useState, useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft, faXmark } from '@fortawesome/free-solid-svg-icons';
import successImage from '../../assets/success.gif';
import { createUserRequest, loginUserRequest } from './redux/login.actions';

const LoginPopup = ({ onClose, onSuccess }) => {
  const dispatch = useDispatch();
  const { loading, error, user } = useSelector((state) => state.login);

  // Login form state
  const [userName, setUserName] = useState('');
  const [password, setPassword] = useState('');
  
  // Create user form state
  const [showCreateUser, setShowCreateUser] = useState(false);
  const [createUserStep, setCreateUserStep] = useState(1);
  const [newUserName, setNewUserName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserPassword, setNewUserPassword] = useState('');

  // Handle successful login or user creation
  useEffect(() => {
    if (user && !loading) {
      const timer = setTimeout(
        () => {
          onSuccess();
          onClose();
        },
        createUserStep === 3 ? 1500 : 300
      );

      return () => clearTimeout(timer);
    }
  }, [user, loading, createUserStep, onClose, onSuccess]);

  // Handle errors
  useEffect(() => {
    if (error && !loading) {
      alert(`Operation failed: ${error.message || 'Please try again'}`);
    }
  }, [error, loading]);

  const handleLogin = useCallback(
    (e) => {
      e.preventDefault();
      if (userName.trim() && password) {
        dispatch(loginUserRequest({ UserName: userName, Password: password }));
      }
    },
    [userName, password, dispatch]
  );

  const handleCreateUserNext = useCallback(() => {
    if (createUserStep === 1 && newUserName.trim() && newUserEmail.trim()) {
      setCreateUserStep(2);
    } else if (createUserStep === 2 && newUserPassword) {
      const userData = {
        name: newUserName,
        email: newUserEmail,
        password: newUserPassword,
      };
      dispatch(createUserRequest(userData));
      setCreateUserStep(3);
    }
  }, [createUserStep, newUserName, newUserEmail, newUserPassword, dispatch]);

  const handleBackStep = useCallback(() => {
    if (createUserStep > 1) {
      setCreateUserStep(createUserStep - 1);
    }
  }, [createUserStep]);

  const handleSignUpClick = useCallback(() => {
    setShowCreateUser(true);
    setCreateUserStep(1);
    setNewUserName('');
    setNewUserEmail('');
    setNewUserPassword('');
  }, []);

  return (
    <>
      <div className="login-popup-backdrop" onClick={onClose}></div>

      <div className="login-popup">
        {(!showCreateUser || createUserStep === 1) && (
          <button className="close-button" onClick={onClose}>
            <FontAwesomeIcon icon={faXmark} />
          </button>
        )}

        {showCreateUser ? (
          <div className="create-user-form">
            {createUserStep === 2 && (
              <FontAwesomeIcon
                onClick={handleBackStep}
                icon={faArrowLeft}
                style={{ cursor: 'pointer', marginBottom: '10px' }}
              />
            )}

            {createUserStep !== 3 && (
              <h3 className="create-account-text">Create Your Account</h3>
            )}

            {createUserStep === 1 && (
              <>
                <input
                  type="text"
                  placeholder="Enter Your Name"
                  value={newUserName}
                  onChange={(e) => setNewUserName(e.target.value)}
                  disabled={loading}
                />
                <input
                  type="email"
                  placeholder="Enter Your Email"
                  value={newUserEmail}
                  onChange={(e) => setNewUserEmail(e.target.value)}
                  disabled={loading}
                />
                <button onClick={handleCreateUserNext} disabled={loading}>
                  Next
                </button>
              </>
            )}

            {createUserStep === 2 && (
              <>
                <input
                  type="password"
                  placeholder="Enter Password"
                  value={newUserPassword}
                  onChange={(e) => setNewUserPassword(e.target.value)}
                  disabled={loading}
                />
                <button onClick={handleCreateUserNext} disabled={loading}>
                  {loading ? 'Creating...' : 'Create Account'}
                </button>
              </>
            )}

            {createUserStep === 3 && (
              <div style={{ textAlign: 'center' }}>
                <img
                  src={successImage}
                  alt="Success"
                  style={{ width: '150px' }}
                />
              </div>
            )}
          </div>
        ) : (
          <form onSubmit={handleLogin} className="create-login-form">
            <input
              type="text"
              placeholder="Username"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              disabled={loading}
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
            />
            <button type="submit" disabled={loading}>
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>
        )}

        {!showCreateUser && (
          <p className="create-account-info-text">
            New to BookMyShow?{' '}
            <span
              style={{ cursor: 'pointer', color: 'red' }}
              onClick={handleSignUpClick}
            >
              Sign Up
            </span>
          </p>
        )}
      </div>
    </>
  );
};

export default LoginPopup;
