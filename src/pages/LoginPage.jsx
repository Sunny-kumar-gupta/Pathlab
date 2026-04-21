import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { FlaskConical, CheckCircle2, Download, Bell, Eye, EyeOff } from 'lucide-react';
import './LoginPage.css';

const LoginPage = () => {
  const { login, setCurrentPage } = useApp();
  const [tab, setTab] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [remember, setRemember] = useState(false);

  const handleSignIn = (e) => {
    e.preventDefault();
    // Demo: admin if email contains 'admin', else patient
    if (email.toLowerCase().includes('admin') || email === '') {
      login('admin');
    } else {
      login('patient');
    }
  };

  const features = [
    { icon: <CheckCircle2 size={18} />, label: 'Quick online booking' },
    { icon: <Download size={18} />, label: 'Instant report downloads' },
    { icon: <Bell size={18} />, label: 'SMS & email notifications' },
  ];

  return (
    <div className="login-page">
      {/* LEFT PANEL */}
      <div className="login-left">
        <div className="login-left-content">
          <div className="login-logo" onClick={() => setCurrentPage('landing')}>
            <div className="logo-icon"><FlaskConical size={20} /></div>
            <span className="logo-text">PathLab</span>
          </div>
          <h2 className="login-tagline">Your Health Journey<br />Starts Here</h2>
          <p className="login-sub">
            Access your test results, book appointments, and manage your health records in one place.
          </p>
          <div className="login-features">
            {features.map((f, i) => (
              <div key={i} className="login-feature">
                <div className="feature-icon">{f.icon}</div>
                <span>{f.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="login-bg-circles">
          <div className="circle circle-1" />
          <div className="circle circle-2" />
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="login-right">
        <div className="login-form-wrapper">
          {/* Tab */}
          <div className="login-tabs">
            <button className={`login-tab ${tab === 'login' ? 'active' : ''}`} onClick={() => setTab('login')}>Login</button>
            <button className={`login-tab ${tab === 'register' ? 'active' : ''}`} onClick={() => setTab('register')}>Register</button>
          </div>

          {tab === 'login' ? (
            <>
              <h2 className="form-title">Welcome Back</h2>
              <p className="form-sub">Enter your credentials to access your account</p>
              <form onSubmit={handleSignIn} className="login-form">
                <div className="form-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    placeholder="john.doe@email.com"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label>Password</label>
                  <div className="input-with-icon">
                    <input
                      type={showPass ? 'text' : 'password'}
                      placeholder="••••••••••"
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                    />
                    <button type="button" className="toggle-pass" onClick={() => setShowPass(!showPass)}>
                      {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>
                <div className="form-row">
                  <label className="checkbox-label">
                    <input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} />
                    <span>Remember me</span>
                  </label>
                  <button type="button" className="link-btn">Forgot password?</button>
                </div>
                <button type="submit" className="btn-submit">Sign In</button>
              </form>
              <div className="or-divider"><span>or continue with</span></div>
              <div className="social-btns">
                <button className="social-btn" onClick={() => login('patient')}>Google</button>
                <button className="social-btn" onClick={() => login('patient')}>Phone OTP</button>
              </div>
              <p className="form-footer">Don't have an account? <button className="link-btn" onClick={() => setTab('register')}>Sign up</button></p>
              <div className="demo-hint">
                <p>Demo: Leave email blank or type "admin" to try admin view</p>
              </div>
            </>
          ) : (
            <>
              <h2 className="form-title">Create Account</h2>
              <p className="form-sub">Join PathLab to manage your health records</p>
              <form onSubmit={handleSignIn} className="login-form">
                <div className="form-group">
                  <label>Full Name</label>
                  <input type="text" placeholder="John Doe" />
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input type="email" placeholder="john.doe@email.com" />
                </div>
                <div className="form-group">
                  <label>Phone Number</label>
                  <input type="tel" placeholder="+91 98765 43210" />
                </div>
                <div className="form-group">
                  <label>Password</label>
                  <input type="password" placeholder="Create a strong password" />
                </div>
                <button type="submit" className="btn-submit">Create Account</button>
              </form>
              <p className="form-footer">Already have an account? <button className="link-btn" onClick={() => setTab('login')}>Sign in</button></p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
