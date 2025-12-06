"use client";
import { useState } from "react";
import Link from "next/link";

export default function Signup() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    setLoading(false);
  };

  const pageStyle = {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    padding: "2rem"
  };

  const cardStyle = {
    width: "100%",
    maxWidth: "450px",
    background: "white",
    borderRadius: "20px",
    padding: "3rem",
    boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3)"
  };

  const logoStyle = {
    fontSize: "2rem",
    fontWeight: 800,
    color: "#1a1a1a",
    textDecoration: "none",
    display: "block",
    marginBottom: "2rem"
  };

  const formStyle = {
    display: "flex",
    flexDirection: "column",
    gap: "1.5rem"
  };

  const labelStyle = {
    display: "block",
    fontWeight: 600,
    color: "#2d3748",
    marginBottom: "0.5rem"
  };

  const inputStyle = {
    width: "100%",
    padding: "0.875rem",
    border: "2px solid #e2e8f0",
    borderRadius: "10px",
    fontSize: "1rem"
  };

  const buttonStyle = {
    padding: "1rem",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    color: "white",
    border: "none",
    borderRadius: "10px",
    fontWeight: 700,
    fontSize: "1rem",
    cursor: "pointer",
    opacity: loading ? 0.6 : 1
  };

  const linkStyle = {
    color: "#667eea",
    textDecoration: "none",
    fontWeight: 600
  };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <Link href="/" style={logoStyle}>
          Digital Platform
        </Link>
        
        <h1 style={{fontSize: "2rem", fontWeight: 800, color: "#1a1a1a", marginBottom: "0.5rem"}}>
          Create Account
        </h1>
        <p style={{color: "#718096", marginBottom: "2rem"}}>
          Join thousands of users today
        </p>
        
        <form onSubmit={handleSubmit} style={formStyle}>
          <div>
            <label style={labelStyle}>Full Name</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({...form, name: e.target.value})}
              required
              placeholder="John Doe"
              style={inputStyle}
            />
          </div>
          
          <div>
            <label style={labelStyle}>Email</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({...form, email: e.target.value})}
              required
              placeholder="your@email.com"
              style={inputStyle}
            />
          </div>
          
          <div>
            <label style={labelStyle}>Password</label>
            <input
              type="password"
              value={form.password}
              onChange={(e) => setForm({...form, password: e.target.value})}
              required
              placeholder="••••••••"
              style={inputStyle}
            />
          </div>
          
          <button type="submit" disabled={loading} style={buttonStyle}>
            {loading ? "Creating account..." : "Create Account"}
          </button>
        </form>
        
        <p style={{textAlign: "center", marginTop: "2rem", color: "#4a5568"}}>
          Already have an account?{" "}
          <Link href="/login" style={linkStyle}>Sign in</Link>
        </p>
      </div>
    </div>
  );
}