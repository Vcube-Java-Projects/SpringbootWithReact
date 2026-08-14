import React from "react";
import UserNavbar from "./userNavbar";

function Dash(){
    return(
        <div>
            <UserNavbar />
            <div className="page-layout">
                <h2 className="text-gradient" style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Dashboard Overview</h2>
                <div className="grid-auto-fit">
                    <div className="card-3d">
                        <h3>Total Bookings</h3>
                        <p style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--primary-color)', marginTop: '1rem' }}>142</p>
                    </div>
                    <div className="card-3d">
                        <h3>Revenue</h3>
                        <p style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--success)', marginTop: '1rem' }}>₹45,200</p>
                    </div>
                    <div className="card-3d">
                        <h3>Active Malls</h3>
                        <p style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--secondary-color)', marginTop: '1rem' }}>8</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Dash;