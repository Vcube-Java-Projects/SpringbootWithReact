import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, UserCircle } from 'lucide-react';

function UserNavbar(){
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (!storedUser) {
            navigate('/login');
        } else {
            try {
                const parsed = JSON.parse(storedUser);
                if (parsed && typeof parsed === 'object') {
                    setUser(parsed);
                } else {
                    localStorage.removeItem('user');
                    navigate('/login');
                }
            } catch (err) {
                console.error("Error parsing user from localStorage:", err);
                localStorage.removeItem('user');
                navigate('/login');
            }
        }
    }, [navigate]);

    return (
        <nav style={{ padding: '1rem 2rem', position: 'sticky', top: 0, zIndex: 50, background: 'rgba(15, 23, 42, 0.8)', backdropFilter: 'blur(10px)', borderBottom: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h1 className="text-gradient" style={{ fontSize: '1.5rem', cursor: 'pointer' }} onClick={() => navigate('/booking')}>BookSnacks</h1>

            <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                {user && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-light)' }}>
                        <button className="btn-outline" onClick={() => navigate('/my-orders')} style={{ padding: '0.5rem 1rem' }}>
                            My Orders
                        </button>
                        <UserCircle size={24} style={{ color: 'var(--secondary-color)', marginLeft: '1rem' }} />
                        <div>
                            <p style={{ fontWeight: '600', fontSize: '0.9rem' }}>{user.uName}</p>
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{user.uMobile}</p>
                        </div>
                    </div>
                )}
                <button
                    className="btn-danger"
                    onClick={() => {
                        localStorage.removeItem("user");
                        navigate("/login");
                    }}
                    style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                >
                    <LogOut size={18} /> Logout
                </button>
            </div>
        </nav>
    );
}

export default UserNavbar;