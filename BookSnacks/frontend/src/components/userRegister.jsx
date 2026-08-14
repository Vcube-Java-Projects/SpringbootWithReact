import React, { useState } from 'react';
import { registerUser, sendOtpToEmail, verifyOtp } from '../apis/api';
import { useNavigate } from 'react-router-dom';
import { Mail, KeyRound, UserCheck, LogIn } from 'lucide-react';

const Register = () => {
  const [uName, setName] = useState('');
  const [uEmail, setEmail] = useState('');
  const [uMobile, setMobile] = useState('');
  const [uPsw, setPsw] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [userOtp, setUserOtp] = useState('');
  const [verified, setVerified] = useState(false);

  const navigate = useNavigate();

  const handleSendOtp = async () => {
    try {
      await sendOtpToEmail(uEmail);
      alert("OTP sent to your email.");
      setOtpSent(true);
    } catch (error) {
      alert("Failed to send OTP: " + error.response?.data?.message);
    }
  };

  const handleVerifyOtp = async () => {
    try {
      const res = await verifyOtp(uEmail, userOtp);
      if (res.data === true) {
        alert("OTP verified successfully!");
        setVerified(true);
      } else {
        alert("Incorrect OTP.");
      }
    } catch (error) {
      alert("OTP verification failed.");
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!verified) {
      alert("Please verify your OTP first.");
      return;
    }

    try {
      await registerUser({ uName, uEmail, uMobile, uPsw });
      alert("Registration successful!");
      navigate("/login");
    } catch (error) {
      alert("Registration failed: " + error.response?.data?.message);
    }
  };

  return (
    <div className="page-layout" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
      <form onSubmit={handleRegister} className="glass-container card-3d" style={{ width: '100%', maxWidth: '450px', textAlign: 'center' }}>
        <h2 className="text-gradient" style={{ marginBottom: '2rem', fontSize: '2rem' }}>Create Account</h2>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
          <input className="input-glass" type="text" placeholder="Full Name" required value={uName} onChange={(e) => setName(e.target.value)} />
          
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <input className="input-glass" type="email" placeholder="Email Address" required value={uEmail} onChange={(e) => setEmail(e.target.value)} disabled={otpSent} />
            {!otpSent && (
              <button className="btn-primary" type="button" onClick={handleSendOtp} style={{ padding: '0 1rem' }}><Mail size={18} /></button>
            )}
          </div>
          
          {otpSent && !verified && (
            <div style={{ display: 'flex', gap: '0.5rem', animation: 'float 0.5s ease-out forwards' }}>
              <input className="input-glass" type="text" placeholder="Enter OTP" value={userOtp} onChange={(e) => setUserOtp(e.target.value)} />
              <button className="btn-primary" type="button" onClick={handleVerifyOtp}><KeyRound size={18} /></button>
            </div>
          )}

          <input className="input-glass" type="number" placeholder="Mobile Number" required value={uMobile} onChange={(e) => setMobile(e.target.value)} />
          <input className="input-glass" type="password" placeholder="Password" required value={uPsw} onChange={(e) => setPsw(e.target.value)} />
        </div>

        <button className="btn-primary" type="submit" disabled={!verified} style={{ width: '100%', marginBottom: '1.5rem', opacity: verified ? 1 : 0.6 }}>
          <UserCheck size={20} /> Complete Registration
        </button>
        
        <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '1.5rem', color: 'var(--text-muted)' }}>
          <p style={{ marginBottom: '0.5rem' }}>Already have an account?</p>
          <button className="btn-outline" type="button" onClick={() => navigate("/login")} style={{ width: '100%' }}>
            <LogIn size={20} /> Back to Login
          </button>
        </div>
      </form>
    </div>
  );
};

export default Register;
