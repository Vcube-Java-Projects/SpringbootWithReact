import React from "react";
import { useNavigate } from "react-router-dom";
import { Popcorn, CalendarCheck } from "lucide-react";
import W1 from "../images/wal/w1.jpg";
import W2 from "../images/wal/w2.png";

function WelcomePage() {
  const navigate = useNavigate();

  return (
    <div className="page-layout" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
      <div className="glass-container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'center', width: '100%' }}>
        
        <div style={{ position: 'relative' }}>
          <img src={W1} alt="Movie poster" style={{ width: '100%', borderRadius: '16px', boxShadow: 'var(--glass-shadow)', filter: 'brightness(0.8)' }} />
          <div style={{ position: 'absolute', top: '-20px', right: '-20px', animation: 'float 6s ease-in-out infinite' }}>
            <img src={W2} alt="Snacks" style={{ width: '150px', filter: 'drop-shadow(0 10px 15px rgba(0,0,0,0.5))' }} />
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div>
            <h1 className="text-gradient" style={{ fontSize: '4rem', lineHeight: '1.1', marginBottom: '1rem' }}>BookSnacks</h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', lineHeight: '1.6' }}>
              Your ultimate companion for booking movie tickets and ordering delicious snacks right to your seat. Experience cinema like never before.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '1rem' }}>
            <button className="btn-primary" onClick={() => navigate("/booking")} style={{ flex: 1, padding: '1rem' }}>
              <Popcorn size={24} /> Start Booking
            </button>
            <button className="btn-outline" onClick={() => navigate("/management")} style={{ flex: 1, padding: '1rem' }}>
              <CalendarCheck size={24} /> Management
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WelcomePage;
