import React, { useEffect, useState } from "react";
import { fetchMalls, deleteMallById, updateMall, addMall } from "../apis/api";
import { useNavigate } from "react-router-dom";
import { PlusCircle, Edit, Trash2, MapPin, MonitorPlay } from 'lucide-react';
import UserNavbar from "./userNavbar";

function Management() {
  const [malls, setMalls] = useState([]);
  const [selectedMall, setSelectedMall] = useState(null);
  const [formData, setFormData] = useState({ mName: "", mLoc: "", mScCon: "" });
  const [showForm, setShowForm] = useState(false);
  const [isUpdateMode, setIsUpdateMode] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    loadMalls();
  }, []);

  const loadMalls = () => {
    fetchMalls()
      .then((res) => {
        if (Array.isArray(res.data)) {
          setMalls(res.data);
        } else {
          setMalls([]);
        }
      })
      .catch((err) => {
        console.error("Error fetching malls:", err);
        setMalls([]);
      });
  };

  const handleDelete = (e, mId) => {
    e.stopPropagation();
    if (window.confirm("Are you sure you want to delete this mall?")) {
      deleteMallById(mId)
        .then(() => loadMalls())
        .catch((err) => {
          alert("Failed to delete mall: " + (err.response?.data?.message || err.response?.data || err.message));
        });
    }
  };

  const openCreateForm = () => {
    setIsUpdateMode(false);
    setFormData({ mName: "", mLoc: "", mScCon: "" });
    setShowForm(true);
  };

  const handleUpdate = (e, mall) => {
    e.stopPropagation();
    setIsUpdateMode(true);
    setSelectedMall(mall);
    setFormData({
      mName: mall.mName,
      mLoc: mall.mLoc,
      mScCon: mall.mScCon,
    });
    setShowForm(true);
  };

  const handleCardClick = (mall) => {
    navigate("/food", { state: { mall } });
  };

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
      ...formData,
      mScCon: Number(formData.mScCon) || 0,
    };
    if (isUpdateMode) {
      updateMall(selectedMall.mId, payload)
        .then(() => {
          alert("Mall updated successfully!");
          loadMalls();
          setShowForm(false);
        })
        .catch((err) => {
          alert("Failed to update mall: " + (err.response?.data?.message || err.response?.data || err.message));
        });
    } else {
      addMall(payload)
        .then(() => {
          alert("Mall created successfully!");
          loadMalls();
          setShowForm(false);
        })
        .catch((err) => {
          alert("Failed to create mall: " + (err.response?.data?.message || err.response?.data || err.message));
        });
    }
  };

  return (
    <div>
      <UserNavbar />
      <div className="page-layout">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h2 className="text-gradient" style={{ fontSize: '2rem' }}>Mall Management</h2>
          <button className="btn-primary" onClick={openCreateForm}>
            <PlusCircle size={20} /> Create New Mall
          </button>
        </div>

        {showForm && (
          <div className="glass-container" style={{ marginBottom: '2rem', animation: 'float 0.5s ease-out forwards' }}>
            <h3 style={{ marginBottom: '1.5rem', color: 'var(--secondary-color)' }}>
              {isUpdateMode ? "Update Mall Details" : "Add New Mall"}
            </h3>
            <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <input className="input-glass" style={{ flex: 1, minWidth: '200px' }} type="text" name="mName" value={formData.mName} onChange={handleChange} placeholder="Mall Name" required />
              <input className="input-glass" style={{ flex: 1, minWidth: '200px' }} type="text" name="mLoc" value={formData.mLoc} onChange={handleChange} placeholder="Location" required />
              <input className="input-glass" style={{ flex: 1, minWidth: '150px' }} type="number" name="mScCon" value={formData.mScCon} onChange={handleChange} placeholder="Screens Count" required />
              <div style={{ display: 'flex', gap: '0.5rem', flex: 1, minWidth: '200px' }}>
                <button className="btn-primary" type="submit" style={{ flex: 1 }}>{isUpdateMode ? "Update" : "Create"}</button>
                <button className="btn-outline" type="button" onClick={() => setShowForm(false)} style={{ flex: 1 }}>Cancel</button>
              </div>
            </form>
          </div>
        )}

        <div className="grid-auto-fit">
          {malls.length === 0 ? (
            <div className="glass-container" style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '2rem' }}>
              <p style={{ color: 'var(--text-muted)' }}>No malls found. Click "Create New Mall" to add one.</p>
            </div>
          ) : (
            malls.map((mall) => (
              <div key={mall.mId} className="card-3d" onClick={() => handleCardClick(mall)}>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: 'var(--text-light)' }}>{mall.mName}</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.5rem', color: 'var(--text-muted)' }}>
                  <p style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><MapPin size={16} /> {mall.mLoc}</p>
                  <p style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><MonitorPlay size={16} /> {mall.mScCon} Screens</p>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button className="btn-primary" style={{ flex: 1, padding: '0.5rem' }} onClick={(e) => handleUpdate(e, mall)}><Edit size={16} /> Edit</button>
                  <button className="btn-danger" style={{ flex: 1, padding: '0.5rem' }} onClick={(e) => handleDelete(e, mall.mId)}><Trash2 size={16} /> Delete</button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Management;
