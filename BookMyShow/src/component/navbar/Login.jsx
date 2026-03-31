import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import LoginPopup from '../../pages/loginPage/LoginPopup';
import { logoutUserSuccess } from '../../pages/loginPage/redux/login.actions';

const Login = () => {
  const [showLoginModal, setShowLoginModal] = useState(false);
  const { user } = useSelector((state) => state.login);
  const dispatch = useDispatch();

  const handleClick = () => {
    if (user) {
      dispatch(logoutUserSuccess());
      setShowLoginModal(false);
    } else {
      setShowLoginModal(true);
    }
  };

  return (
    <>
      <div className="sign-in-button-container" onClick={handleClick}>
        {user ? 'Sign out' : 'Sign in'}
      </div>
      {showLoginModal && (
        <LoginPopup
          onClose={() => setShowLoginModal(false)}
          onSuccess={() => setShowLoginModal(false)}
        />
      )}
    </>
  );
};

export default Login;
