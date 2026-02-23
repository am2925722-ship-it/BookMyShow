import React, { useState } from 'react'

const LoginPopup = ({ onClose, onSuccess }) => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = (e) => {
    e.preventDefault()
    // Add your login logic here
    if (username && password) {
      onSuccess()
      onClose()
    }
  }

  return (
    <>
      <div className="login-popup-backdrop"></div>
      <div className="login-popup">
        <button className="close-button" onClick={onClose}>X</button>
        <h2>Login</h2>
        <form onSubmit={handleLogin}>
          <input 
            type="text" 
            placeholder="Username" 
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input 
            type="password" 
            placeholder="Password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit">Login</button>
        </form>
      </div>
    </>
  )
}

export default LoginPopup