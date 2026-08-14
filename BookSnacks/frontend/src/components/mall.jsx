import React, { useState } from 'react';
import { addMall } from '../apis/api';

const Mall = () => {
  const [mName, setName] = useState('');
  const [mLoc, setLoc] = useState('');
  const [mScCon, setScreen] = useState('');

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await addMall({ mName, mLoc, mScCon });
      alert('Mall added successful!');
    } catch (error) {
      alert('Mall added failed: ' + error.response.data.message);
    }
  };

  return (
    <div className="page-layout" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
      <form onSubmit={handleRegister} className="glass-container card-3d" style={{ width: '100%', maxWidth: '400px', textAlign: 'center' }}>
        <h2 className="text-gradient" style={{ marginBottom: '2rem', fontSize: '2rem' }}>Add New Mall</h2>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
          <input
            className="input-glass"
            type="text"
            placeholder="Mall Name"
            required
            value={mName}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            className="input-glass"
            type="text"
            placeholder="Location"
            required
            value={mLoc}
            onChange={(e) => setLoc(e.target.value)}
          />
          <input
            className="input-glass"
            type="number"
            placeholder="Screen Count"
            required
            value={mScCon}
            onChange={(e) => setScreen(e.target.value)}
          />
        </div>
        <button className="btn-primary" type="submit" style={{ width: '100%' }}>Add Mall</button>
      </form>
    </div>
  );
};

export default Mall;
