import React, { useEffect, useState } from "react";
import { fetchOrdersByUser } from "../apis/api";
import UserNavbar from "./userNavbar";
import { ShoppingBag, MapPin, MonitorPlay, CheckCircle } from "lucide-react";

const UserOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userStr = localStorage.getItem("user");
    if (userStr) {
      const user = JSON.parse(userStr);
      const userId = user.uId || user.uid || user.id;
      if (userId) {
        fetchOrdersByUser(userId)
          .then((res) => {
            setOrders(res.data);
            setLoading(false);
          })
          .catch((err) => {
            console.error("Error fetching orders:", err);
            setLoading(false);
          });
      } else {
        setLoading(false);
      }
    } else {
      setLoading(false);
    }
  }, []);

  return (
    <div>
      <UserNavbar />
      <div className="page-layout">
        <h2 className="text-gradient" style={{ fontSize: '2rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <ShoppingBag size={28} /> My Orders
        </h2>

        {loading ? (
          <p style={{ color: 'var(--text-muted)' }}>Loading orders...</p>
        ) : orders.length === 0 ? (
          <div className="glass-container" style={{ textAlign: 'center', padding: '3rem' }}>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>You have no orders yet.</p>
          </div>
        ) : (
          <div className="grid-auto-fit">
            {orders.map((order) => (
              <div key={order.oId} className="card-3d" style={{ display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem' }}>
                  <h3 style={{ fontSize: '1.2rem', color: 'var(--text-light)' }}>Order #{order.oId}</h3>
                  <span style={{ 
                    backgroundColor: order.oDone ? 'rgba(16, 185, 129, 0.2)' : 'rgba(234, 179, 8, 0.2)', 
                    color: order.oDone ? 'var(--success)' : 'var(--warning)', 
                    padding: '0.25rem 0.75rem', 
                    borderRadius: '20px', 
                    fontSize: '0.8rem',
                    fontWeight: 'bold',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.25rem'
                  }}>
                    {order.oDone ? <><CheckCircle size={14} /> Completed</> : "Pending"}
                  </span>
                </div>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem', flex: 1 }}>
                  <p style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <MapPin size={16} /> {order.mall?.mName} ({order.mall?.mLoc})
                  </p>
                  <p style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <MonitorPlay size={16} /> Screen {order.mScNo} | Seat {order.seatNo}
                  </p>
                  
                  <div style={{ marginTop: '0.5rem', background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '8px' }}>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-light)', marginBottom: '0.5rem' }}>Items:</p>
                    <ul style={{ listStyleType: 'none', padding: 0, margin: 0 }}>
                      {order.items?.map((item, idx) => (
                        <li key={idx} style={{ color: 'var(--text-muted)', fontSize: '0.85rem', display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                          <span>{item.quantity}x {item.fName}</span>
                          <span>₹{item.fPrice * item.quantity}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '1rem', borderTop: '1px solid var(--glass-border)' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Total Amount</span>
                  <span style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'var(--success)' }}>₹{order.oPrice}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default UserOrders;
