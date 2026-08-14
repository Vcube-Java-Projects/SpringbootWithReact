import React, { useState, useEffect } from "react";
import { addFood, fetchFoodsByMall, updateFood, deleteFood } from "../apis/api";
import { useLocation } from "react-router-dom";
import { PlusCircle, Edit, Trash2, Image as ImageIcon } from 'lucide-react';
import UserNavbar from "./userNavbar";

const Food = () => {
  const location = useLocation();
  const mall = location.state?.mall;

  const [fName, setName] = useState("");
  const [fPrice, setPrice] = useState("");
  const [fImg, setImg] = useState("");
  const [foods, setFoods] = useState([]);
  const [editingFood, setEditingFood] = useState(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    if (mall?.mId) {
      loadFoods();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mall]);

  const loadFoods = async () => {
    try {
      const res = await fetchFoodsByMall(mall.mId);
      setFoods(res.data);
    } catch (err) {
      console.error("Failed to load foods", err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingFood) {
        await updateFood(editingFood.fId, { fName, fPrice, fImg, mall });
        alert("Food updated!");
        setEditingFood(null);
      } else {
        await addFood({ fName, fPrice, fImg, mall });
        alert("Food added!");
      }
      setName("");
      setPrice("");
      setImg("");
      setShowForm(false);
      loadFoods();
    } catch (error) {
      alert("Failed to save food: " + error.response?.data?.message);
    }
  };

  const handleEdit = (food) => {
    setEditingFood(food);
    setName(food.fName);
    setPrice(food.fPrice);
    setImg(food.fImg);
    setShowForm(true);
  };

  const handleDelete = async (fId) => {
    if (window.confirm("Delete this food item?")) {
      await deleteFood(fId);
      loadFoods();
    }
  };

  return (
    <div>
      <UserNavbar />
      <div className="page-layout">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h2 className="text-gradient" style={{ fontSize: '2rem' }}>Menu: {mall?.mName}</h2>
          <button className="btn-primary" onClick={() => {
            setEditingFood(null);
            setName("");
            setPrice("");
            setImg("");
            setShowForm(true);
          }}>
            <PlusCircle size={20} /> Add Food Item
          </button>
        </div>

        {showForm && (
          <div className="glass-container" style={{ marginBottom: '2rem', animation: 'float 0.5s ease-out forwards' }}>
            <h3 style={{ marginBottom: '1.5rem', color: 'var(--secondary-color)' }}>
              {editingFood ? "Update Food Item" : "Add New Food Item"}
            </h3>
            <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <input className="input-glass" style={{ flex: 1, minWidth: '200px' }} type="text" placeholder="Name" required value={fName} onChange={(e) => setName(e.target.value)} />
              <input className="input-glass" style={{ flex: 1, minWidth: '150px' }} type="number" placeholder="Price" required value={fPrice} onChange={(e) => setPrice(e.target.value)} />
              <div style={{ display: 'flex', gap: '0.5rem', flex: 1, minWidth: '250px' }}>
                <div style={{ position: 'relative', flex: 1 }}>
                  <ImageIcon size={20} style={{ position: 'absolute', top: '50%', transform: 'translateY(-50%)', left: '10px', color: 'var(--text-muted)' }} />
                  <input className="input-glass" style={{ width: '100%', paddingLeft: '40px' }} type="text" placeholder="Image URL" required value={fImg} onChange={(e) => setImg(e.target.value)} />
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem', flex: 1, minWidth: '200px' }}>
                <button className="btn-primary" type="submit" style={{ flex: 1 }}>{editingFood ? "Update" : "Add"}</button>
                <button className="btn-outline" type="button" onClick={() => setShowForm(false)} style={{ flex: 1 }}>Cancel</button>
              </div>
            </form>
          </div>
        )}

        <div className="grid-auto-fit">
          {foods.length === 0 ? (
            <div className="glass-container" style={{ gridColumn: '1 / -1', textAlign: 'center' }}>
              <p style={{ color: 'var(--text-muted)' }}>No foods available for this mall yet.</p>
            </div>
          ) : (
            foods.map((f) => (
              <div key={f.fId} className="card-3d" style={{ display: 'flex', flexDirection: 'column' }}>
                <div style={{ position: 'relative', width: '100%', height: '180px', marginBottom: '1rem', overflow: 'hidden', borderRadius: '10px' }}>
                  <img src={f.fImg} alt={f.fName} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s ease' }} />
                </div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--text-light)' }}>{f.fName}</h3>
                <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--secondary-color)', marginBottom: '1.5rem' }}>₹{f.fPrice}</p>
                <div style={{ display: 'flex', gap: '0.5rem', marginTop: 'auto' }}>
                  <button className="btn-primary" onClick={() => handleEdit(f)} style={{ flex: 1, padding: '0.5rem' }}><Edit size={16} /> Edit</button>
                  <button className="btn-danger" onClick={() => handleDelete(f.fId)} style={{ flex: 1, padding: '0.5rem' }}><Trash2 size={16} /> Delete</button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Food;
