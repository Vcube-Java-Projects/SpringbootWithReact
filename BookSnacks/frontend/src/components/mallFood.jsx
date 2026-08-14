import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { fetchFoodsByMall, sendOrder } from "../apis/api";
import UserNavbar from "./userNavbar";

const MallFood = () => {
  const { state } = useLocation();
  const { mall, mScNo, seatNo } = state || {};
  const [foods, setFoods] = useState([]);
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  useEffect(() => {
    if (mall?.mId) {
      fetchFoodsByMall(mall.mId)
        .then((res) => setFoods(res.data))
        .catch((err) => console.error("Failed to load foods", err));
    }
  }, [mall]);

  const handleAddToCart = (food) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.fId === food.fId);
      if (existing) {
        return prev.map((item) =>
          item.fId === food.fId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...food, quantity: 1 }];
    });
  };

  const handleIncrement = (fId) => {
    setCart((prev) =>
      prev.map((item) =>
        item.fId === fId ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const handleDecrement = (fId) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.fId === fId ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveFromCart = (fId) => {
    setCart((prev) => prev.filter((item) => item.fId !== fId));
  };

  const oPrice = cart.reduce(
    (sum, item) => sum + item.fPrice * item.quantity,
    0
  );

  const handleConfirmOrder = async () => {
    if (!user || typeof user !== 'object' || (!user.uId && !user.uid && !user.id)) {
      alert("Session expired or invalid user. Please log in again.");
      localStorage.removeItem("user");
      return;
    }

    const order = {
      user,
      mall,
      mScNo,
      seatNo,
      items: cart,
      oPrice,
    };

    try {
      await sendOrder(order);
      alert(
        `Order confirmed for ${mall.mName}, Screen ${mScNo}, Seat ${seatNo}!`
      );
      setCart([]);
    } catch (error) {
      alert(
        "Failed to place order: " +
          (error.response?.data?.message || error.message)
      );
    }
  };

  return (
    <div>
      <UserNavbar />
      <div className="page-layout">
        <div className="glass-container" style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 className="text-gradient" style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{mall?.mName} - Menu</h2>
            <p style={{ color: 'var(--text-muted)' }}>Screen: {mScNo} | Seat: {seatNo}</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <h3 style={{ color: 'var(--text-light)', marginBottom: '0.5rem' }}>Cart Total</h3>
            <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--success)' }}>₹{oPrice}</p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '2rem', flexDirection: 'row', flexWrap: 'wrap' }}>
          <div style={{ flex: '2', minWidth: '300px' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: 'var(--text-light)' }}>Available Items</h3>
            <div className="grid-auto-fit">
              {foods.map((food) => (
                <div key={food.fId} className="card-3d" style={{ display: 'flex', flexDirection: 'column' }}>
                  <div style={{ position: 'relative', width: '100%', height: '150px', marginBottom: '1rem', overflow: 'hidden', borderRadius: '10px' }}>
                    <img src={food.fImg} alt={food.fName} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s ease' }} />
                  </div>
                  <h4 style={{ fontSize: '1.1rem', marginBottom: '0.5rem', color: 'var(--text-light)' }}>{food.fName}</h4>
                  <p style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'var(--secondary-color)', marginBottom: '1.5rem' }}>₹{food.fPrice}</p>
                  <button className="btn-primary" onClick={() => handleAddToCart(food)} style={{ marginTop: 'auto', width: '100%' }}>
                    Add to Cart
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div style={{ flex: '1', minWidth: '300px' }}>
            <div className="glass-container" style={{ position: 'sticky', top: '100px' }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: 'var(--text-light)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                🛒 Your Cart
              </h3>
              
              {cart.length === 0 ? (
                <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '2rem 0' }}>No items in cart.</p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {cart.map((item) => (
                    <div key={item.fId} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '8px' }}>
                      <div>
                        <h4 style={{ color: 'var(--text-light)', marginBottom: '0.25rem' }}>{item.fName}</h4>
                        <p style={{ color: 'var(--secondary-color)', fontSize: '0.9rem' }}>₹{item.fPrice}</p>
                      </div>
                      
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <button className="btn-outline" onClick={() => handleDecrement(item.fId)} style={{ padding: '0.25rem 0.5rem', minWidth: '30px' }}>−</button>
                        <span style={{ fontWeight: 'bold' }}>{item.quantity}</span>
                        <button className="btn-outline" onClick={() => handleIncrement(item.fId)} style={{ padding: '0.25rem 0.5rem', minWidth: '30px' }}>+</button>
                        <button className="btn-danger" onClick={() => handleRemoveFromCart(item.fId)} style={{ padding: '0.25rem 0.5rem', marginLeft: '0.5rem' }}>🗑</button>
                      </div>
                    </div>
                  ))}
                  
                  <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '1.5rem', marginTop: '0.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', fontSize: '1.25rem', fontWeight: 'bold' }}>
                      <span>Total:</span>
                      <span style={{ color: 'var(--success)' }}>₹{oPrice}</span>
                    </div>
                    <button className="btn-primary" onClick={handleConfirmOrder} style={{ width: '100%', padding: '1rem' }}>
                      Confirm Order
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MallFood;
