import React, { useState } from 'react';
import UserNavbar from './userNavbar';
import MallList from './mallList';
import Screens from './screens';
import "../css/booking.css";

function BookingPage() {
  const [selectedMall, setSelectedMall] = useState(null);

  return (
    <div>
      <UserNavbar />
      <div className="page-layout">
        <h2 className="text-gradient" style={{ fontSize: '2.5rem', marginBottom: '2rem', textAlign: 'center' }}>Book Your Experience</h2>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {!selectedMall ? (
            <MallList onSelectMall={(mall) => setSelectedMall(mall)} />
          ) : (
            <div className="glass-container" style={{ animation: 'float 0.5s ease-out forwards' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem' }}>
                <h3 style={{ fontSize: '1.5rem', color: 'var(--text-light)' }}>Selected Mall: <span style={{ color: 'var(--secondary-color)' }}>{selectedMall.mName}</span></h3>
                <button className="btn-outline" onClick={() => setSelectedMall(null)}>Change Mall</button>
              </div>
              <Screens mall={selectedMall} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default BookingPage;
