import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import UserNavbar from './userNavbar';

const SeatPage = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const { mall, mScNo } = state || {};

  const handleSeatSelect = (seatNo) => {
    navigate("/mallFood", {
      state: { mall, mScNo, seatNo }
    });
  };

  const seats = Array.from({ length: 60 }, (_, i) => (
    <div
      key={i}
      style={{
        width: '50px',
        height: '50px',
        backgroundColor: 'rgba(255,255,255,0.1)',
        border: '1px solid var(--glass-border)',
        color: 'var(--text-light)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: '8px',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        userSelect: 'none',
        fontWeight: 'bold'
      }}
      onMouseEnter={(e) => {
        e.target.style.backgroundColor = 'var(--primary-color)';
        e.target.style.transform = 'translateY(-2px)';
        e.target.style.boxShadow = '0 5px 15px rgba(139, 92, 246, 0.4)';
      }}
      onMouseLeave={(e) => {
        e.target.style.backgroundColor = 'rgba(255,255,255,0.1)';
        e.target.style.transform = 'translateY(0)';
        e.target.style.boxShadow = 'none';
      }}
      onClick={() => handleSeatSelect(i + 1)}
    >
      {i + 1}
    </div>
  ));

  return (
    <div>
      <UserNavbar/>
      <div className="page-layout" style={{ textAlign: 'center' }}>
        <h2 className="text-gradient" style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{mall?.mName}</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '1.2rem' }}>Screen {mScNo} - Select your seat</p>
        
        <div className="glass-container" style={{ display: 'inline-block' }}>
          <div style={{
            width: '100%', 
            height: '30px', 
            background: 'linear-gradient(to bottom, rgba(255,255,255,0.2), transparent)', 
            borderRadius: '100% 100% 0 0', 
            marginBottom: '3rem',
            borderTop: '2px solid var(--secondary-color)',
            boxShadow: '0 -10px 20px rgba(6, 182, 212, 0.2)'
          }}>
            <p style={{ color: 'var(--secondary-color)', fontSize: '0.8rem', paddingTop: '5px', letterSpacing: '2px' }}>SCREEN</p>
          </div>
          
          <div style={{
            display: 'grid', 
            gridTemplateColumns: 'repeat(10, 1fr)',
            gap: '15px', 
            justifyContent: 'center'
          }}>
            {seats}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SeatPage;
