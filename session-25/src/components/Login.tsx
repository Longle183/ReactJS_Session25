import React from 'react'
import "./Login.scss";

export default function Login() {
  return (
    <div className="login-container">
      <div className="login-box">
        <h2 className="login-title">Login account</h2>

        <div className="form-group">
          <label>Your email</label>
          <input type="email" placeholder="name@company.com" />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input type="password" placeholder="••••••••" />
        </div>

        <button className="login-btn">Login an account</button>

        <p className="login-footer">
          Already have an account? <a href="#">Register here</a>
        </p>
      </div>
    </div>
  );
}

