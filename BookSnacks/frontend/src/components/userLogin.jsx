import React, { useState } from "react";
import { loginUser } from "../apis/api";
import { useNavigate } from "react-router-dom";
import { LogIn, UserPlus } from "lucide-react";

const Login = () => {
  const [uName, setUname] = useState("");
  const [uMobile, setMobile] = useState("");
  const [uPsw, setPsw] = useState("");
  const [errorMsg, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await loginUser({ uName, uMobile, uPsw });
      alert("Login successful!");
      localStorage.setItem("user", JSON.stringify(response.data));
      navigate("/booking");
    } catch (error) {
      setError(
        error.response?.data?.message || "Login failed. Please try again."
      );
    }
  };
  
  return (
    <div className="page-layout" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
      <form onSubmit={handleLogin} className="glass-container card-3d" style={{ width: '100%', maxWidth: '400px', textAlign: 'center' }}>
        <h2 className="text-gradient" style={{ marginBottom: '2rem', fontSize: '2rem' }}>Welcome Back</h2>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
          <input
            className="input-glass"
            type="text"
            placeholder="Username"
            required
            value={uName}
            onChange={(e) => setUname(e.target.value)}
          />
          <input
            className="input-glass"
            type="number"
            placeholder="Mobile Number"
            required
            value={uMobile}
            onChange={(e) => setMobile(e.target.value)}
          />
          <input
            className="input-glass"
            type="password"
            placeholder="Password"
            required
            value={uPsw}
            onChange={(e) => setPsw(e.target.value)}
          />
        </div>

        <button className="btn-primary" type="submit" style={{ width: '100%', marginBottom: '1rem' }}>
          <LogIn size={20} /> Login
        </button>
        
        {errorMsg && <p style={{ color: "var(--danger)", marginBottom: '1rem' }}>{errorMsg}</p>}
        
        <div style={{ marginTop: '1rem', color: 'var(--text-muted)' }}>
          <p style={{ marginBottom: '0.5rem' }}>Don't have an account?</p>
          <button className="btn-outline" type="button" onClick={() => navigate("/register")} style={{ width: '100%' }}>
            <UserPlus size={20} /> Register
          </button>
        </div>
      </form>
    </div>
  );
};

export default Login;
