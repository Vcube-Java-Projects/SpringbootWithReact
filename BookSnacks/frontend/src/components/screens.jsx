import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MonitorPlay } from 'lucide-react';

function Screens({ mall }) {
  const navigate = useNavigate();

  if (!mall) return null;

  const handleScreenClick = (mScNo) => {
    navigate("/seatPage", { state: { mall, mScNo } });
  };

  const boxes = Array.from({ length: mall.mScCon }, (_, i) => (
    <div
      key={i}
      className="card-3d"
      style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '2rem', gap: '0.5rem', minWidth: '150px' }}
      onClick={() => handleScreenClick(i + 1)}
    >
      <MonitorPlay size={32} style={{ color: 'var(--secondary-color)' }} />
      <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>Screen {i + 1}</span>
    </div>
  ));

  return (
    <div>
      <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: 'var(--text-light)' }}>Select a Screen</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem' }}>
        {boxes}
      </div>
    </div>
  );
}

export default Screens;
