import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth, createRecaptcha } from '../../services/firebase';
import { signInWithPhoneNumber } from 'firebase/auth';
import './Login.css';

const Login = () => {
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [confirmationResult, setConfirmationResult] = useState(null);
  const navigate = useNavigate();

  const sendOtp = (e) => {
    e.preventDefault();
    const recaptcha = createRecaptcha('recaptcha-container-login');
    signInWithPhoneNumber(auth, phone, recaptcha)
      .then((result) => {
        setConfirmationResult(result);
        alert('OTP sent');
      })
      .catch((err) => {
        console.error(err);
        alert('Failed to send OTP: ' + err.message);
      });
  };

  const verifyOtp = (e) => {
    e.preventDefault();
    if (confirmationResult) {
      confirmationResult
        .confirm(otp)
        .then((res) => {
          // login successful
          navigate('/profile');
        })
        .catch((err) => {
          console.error(err);
          alert('Incorrect OTP');
        });
    }
  };

  return (
    <div className="login-container">
      <h2>Login</h2>
      {!confirmationResult && (
        <form onSubmit={sendOtp} className="form">
          <label>
            Mobile Number
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+11234567890"
              required
            />
          </label>
          <button type="submit">Send OTP</button>
        </form>
      )}
      {confirmationResult && (
        <form onSubmit={verifyOtp} className="form">
          <label>
            Enter OTP
            <input
              type="text"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              required
            />
          </label>
          <button type="submit">Verify OTP</button>
        </form>
      )}
      <div id="recaptcha-container-login"></div>
    </div>
  );
};

export default Login;
