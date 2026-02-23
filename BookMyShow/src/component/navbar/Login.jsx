import React from 'react'
import { useState } from 'react'
import LoginPopup from '../../pages/loginPage/LoginPopup' // Import your login form

const Login = () => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [showLoginModal, setShowLoginModal] = useState(false);

    const handleClick = () => {
        if (isLoggedIn) {
            setIsLoggedIn(false);
            setShowLoginModal(false);
        }
        else
       {
        setShowLoginModal(true);}
    }

    return (
        <>
            <div className="sign-in-button-container" onClick={handleClick}>
                {isLoggedIn ? "Sign out" : "Sign in"}
            </div>
            {showLoginModal && <LoginPopup onClose={() => setShowLoginModal(false)} onSuccess={() => setIsLoggedIn(true)} />}
        </>
    )
}

export default Login