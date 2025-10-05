import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext';

function LoginPage(){
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { token, login, logout } = useAuth();
  
    const handleLogin = async () => {
      try {
        await login(email, password);
        alert("Login Successful! Token stored.");
      } catch (error) {
        alert("Login Failed. Check the console for details.");
      }
    };
  
    return (
      <div>
        <h1>TaskFlow Login</h1>
        {token ? (
          <div>
            <p>Logged in! Token: {token.substring(0, 20)}...</p>
            <button onClick={logout}>Logout</button>
          </div>
        ) : (
          <div>
            <div>
              <input 
                type="email" 
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)} 
              />
            </div>
            <div>
              <input 
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <button onClick={handleLogin}>Login</button>
          </div>
        )}
      </div>
    );
}

export default LoginPage