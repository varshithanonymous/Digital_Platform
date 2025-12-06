"use client";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navStyle = {
    position: "fixed",
    top: 0,
    width: "100%",
    background: "rgba(255, 255, 255, 0.95)",
    backdropFilter: "blur(10px)",
    borderBottom: "1px solid rgba(0, 0, 0, 0.1)",
    zIndex: 1000,
    padding: "1rem 0"
  };

  const containerStyle = {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 2rem",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  };

  const logoStyle = {
    fontSize: "1.5rem",
    fontWeight: 800,
    color: "#1a1a1a",
    textDecoration: "none"
  };

  const navLinksStyle = {
    display: "flex",
    gap: "2rem",
    alignItems: "center"
  };

  const linkStyle = {
    color: "#4a5568",
    textDecoration: "none",
    fontWeight: 500
  };

  const btnLoginStyle = {
    padding: "0.5rem 1.5rem",
    border: "2px solid #2d3748",
    borderRadius: "8px",
    color: "#2d3748",
    textDecoration: "none",
    fontWeight: 600
  };

  const btnSignupStyle = {
    padding: "0.5rem 1.5rem",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    borderRadius: "8px",
    color: "white",
    textDecoration: "none",
    fontWeight: 600
  };

  return (
    <nav style={navStyle}>
      <div style={containerStyle}>
        <Link href="/" style={logoStyle}>
          Digital Platform
        </Link>
        
        <div style={navLinksStyle}>
          <Link href="/" style={linkStyle}>Home</Link>
          <Link href="/pricing" style={linkStyle}>Pricing</Link>
          <Link href="/contact" style={linkStyle}>Contact</Link>
          <Link href="/login" style={btnLoginStyle}>Log In</Link>
          <Link href="/signup" style={btnSignupStyle}>Sign Up</Link>
        </div>
      </div>
    </nav>
  );
}