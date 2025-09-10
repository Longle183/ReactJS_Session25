import React from 'react'
import "./Register.scss";

export default function Register() {
  return (
    <div className="register-container">
      <div className="register-box">
        <h2 className="register-title">Create account</h2>

        <div className="form-group">
          <label>Your email</label>
          <input type="email" placeholder="name@company.com" />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input type="password" placeholder="••••••••" />
        </div>

        <div className="form-group">
          <label>Confirm password</label>
          <input type="password" placeholder="••••••••" />
        </div>

        <button className="register-btn">Create an account</button>

        <p className="register-footer">
          Already have an account? <a href="/login">Login here</a>
        </p>
      </div>
    </div>
  );
}

