import React, { useEffect, useState } from "react";
import { fetchMalls } from "../apis/api";
import { MapPin, MonitorPlay, CheckCircle } from "lucide-react";

function MallList({ onSelectMall }) {
  const [malls, setMalls] = useState([]);

  useEffect(() => {
    fetchMalls()
      .then((res) => setMalls(res.data))
      .catch((err) => console.error("Error fetching malls:", err));
  }, []);

  return (
    <div>
      <h2 className="text-gradient" style={{ fontSize: '1.75rem', marginBottom: '1.5rem' }}>Select a Mall</h2>
      <div className="grid-auto-fit">
        {malls.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>No malls available.</p>
        ) : (
          malls.map((m) => (
            <div key={m.mId} className="card-3d" onClick={() => onSelectMall(m)} style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: 'var(--text-light)' }}>{m.mName}</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.5rem', color: 'var(--text-muted)' }}>
                <p style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><MapPin size={16} /> {m.mLoc}</p>
                <p style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><MonitorPlay size={16} /> {m.mScCon} Screens</p>
              </div>
              <button className="btn-primary" style={{ width: '100%', marginTop: 'auto' }}>
                <CheckCircle size={18} /> Select
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default MallList;
