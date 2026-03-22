import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft, faXmark } from '@fortawesome/free-solid-svg-icons';
import successImage from '../../assets/success.gif';
import { createUserRequest, loginUserRequest } from './redux/login.actions';

const LoginPopup = ({ onClose, onSuccess }) => {
  const dispatch = useDispatch();
  const { loading, error, user } = useSelector((state) => state.login);

  const [UserName, setUsername] = useState('');
  const [Password, setPassword] = useState('');
  const [showCreateUser, setShowCreateUser] = useState(false);
  const [createUserStep, setCreateUserStep] = useState(1);
  const [newUserName, setNewUserName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserPassword, setNewUserPassword] = useState('');
  console.log(
    'LoginPopup rendered with user:',
    user,
    'loading:',
    loading,
    'error:',
    error
  );
  // ✅ Auto close when user is created/logged in successfully
  useEffect(() => {
    if (user && createUserStep === 3) {
      const timer = setTimeout(() => {
        onSuccess();
        onClose();
      }, 1500);

      return () => clearTimeout(timer);
    }
  }, [user, createUserStep, onClose, onSuccess]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (UserName && Password) {
      dispatch(loginUserRequest({ UserName, Password }));
    }
  };

  // Handle login/logout after API response
  useEffect(() => {
    if (user && !loading && !showCreateUser) {
      onSuccess();
      onClose();
    }
  }, [user, loading, showCreateUser, onSuccess, onClose]);

  // Handle login errors
  useEffect(() => {
    if (error && !loading) {
      alert(`Operation failed: ${error.message || 'Please try again'}`);
    }
  }, [error, loading]);

  const handleCreateUserNext = () => {
    if (createUserStep === 1 && newUserName && newUserEmail) {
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
  };

  const handleBackStep = () => {
    if (createUserStep > 1) {
      setCreateUserStep(createUserStep - 1);
    }
  };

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
            {/* Back arrow only on step 2 */}
            {createUserStep === 2 && (
              <FontAwesomeIcon
                onClick={handleBackStep}
                icon={faArrowLeft}
                style={{ cursor: 'pointer', marginBottom: '10px' }}
              />
            )}

            {/* Heading only for step 1 & 2 */}
            {createUserStep !== 3 && (
              <h3 className="create-account-text">Create Your Account</h3>
            )}

            {/* Step 1 */}
            {createUserStep === 1 && (
              <>
                <input
                  type="text"
                  placeholder="Enter Your Name"
                  value={newUserName}
                  onChange={(e) => setNewUserName(e.target.value)}
                />
                <input
                  type="email"
                  placeholder="Enter Your Email"
                  value={newUserEmail}
                  onChange={(e) => setNewUserEmail(e.target.value)}
                />
                <button onClick={handleCreateUserNext} disabled={loading}>
                  Next
                </button>
              </>
            )}

            {/* Step 2 */}
            {createUserStep === 2 && (
              <>
                <input
                  type="password"
                  placeholder="Enter Password"
                  value={newUserPassword}
                  onChange={(e) => setNewUserPassword(e.target.value)}
                />
                <button onClick={handleCreateUserNext} disabled={loading}>
                  {loading ? 'Creating...' : 'Create Account'}
                </button>
              </>
            )}

            {/* Step 3 - Success GIF */}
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
              value={UserName}
              onChange={(e) => setUsername(e.target.value)}
              disabled={loading}
            />
            <input
              type="password"
              placeholder="Password"
              value={Password}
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
              onClick={() => {
                setShowCreateUser(true);
                setCreateUserStep(1);
                setNewUserName('');
                setNewUserEmail('');
                setNewUserPassword('');
              }}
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
