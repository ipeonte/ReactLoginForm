import React, { useState } from 'react';
import './App.css';

function LoginForm({ onSubmit }) {

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  // console.log(username.length, password.length);
  const btnDisabled = username.length === 0 || password.length === 0;

  const handleSubmit = function (event) {
    event.preventDefault();
    onSubmit(username, password);
  }

  const handleUsernameChange = (value) => {
    setUsername(value);
  }

  const handlePasswordChange = (value) => {
    setPassword(value);
  }

  return (
    <div className="LoginForm">
      <label htmlFor="usr-input">Username:</label>
      <input type="text" id="usr-input" value={username} placeholder="username"
        onChange={(e) => handleUsernameChange(e.target.value)} />
      <br />
      <label htmlFor="pwd-input">Password:</label>
      <input type="password" id="pwd-input" value={password} placeholder="password"
        onChange={(e) => handlePasswordChange(e.target.value)} />
      <br />
      <button type="submit" onClick={handleSubmit} disabled={btnDisabled} id="btn-login">Login</button>
    </div>
  );
}

export default LoginForm;
