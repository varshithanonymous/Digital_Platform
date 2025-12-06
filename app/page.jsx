"use client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function Home() {
  const heroStyle = {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    color: "white",
    textAlign: "center",
    padding: "2rem",
    paddingTop: "80px"
  };

  const heroContentStyle = {
    maxWidth: "800px"
  };

  const h1Style = {
    fontSize: "clamp(2.5rem, 8vw, 5rem)",
    fontWeight: 900,
    marginBottom: "1.5rem",
    lineHeight: 1.1
  };

  const pStyle = {
    fontSize: "clamp(1.125rem, 3vw, 1.5rem)",
    marginBottom: "2.5rem",
    opacity: 0.95
  };

  const btnContainerStyle = {
    display: "flex",
    gap: "1rem",
    justifyContent: "center",
    flexWrap: "wrap"
  };

  const btnStyle = {
    padding: "1rem 2.5rem",
    fontSize: "1.125rem",
    fontWeight: 700,
    borderRadius: "12px",
    textDecoration: "none",
    background: "white",
    color: "#667eea"
  };

  const featuresSectionStyle = {
    padding: "6rem 2rem",
    background: "white"
  };

  const containerStyle = {
    maxWidth: "1200px",
    margin: "0 auto"
  };

  const h2Style = {
    fontSize: "3rem",
    fontWeight: 800,
    textAlign: "center",
    marginBottom: "4rem",
    color: "#1a1a1a"
  };

  const gridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "2rem"
  };

  const ctaSectionStyle = {
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    padding: "6rem 2rem",
    textAlign: "center",
    color: "white"
  };

  return (
    <>
      <Navbar />
      
      <main>
        <section style={heroStyle}>
          <div style={heroContentStyle}>
            <h1 style={h1Style}>
              Welcome to Digital Platform
            </h1>
            <p style={pStyle}>
              Transform your business with our innovative solution
            </p>
            <div style={btnContainerStyle}>
              <Link href="/signup" style={btnStyle}>
                Get Started Free
              </Link>
            </div>
          </div>
        </section>
        
        <section style={featuresSectionStyle}>
          <div style={containerStyle}>
            <h2 style={h2Style}>
              Why Choose Digital Platform?
            </h2>
            
            <div style={gridStyle}>
        <div key="0" style={{
          padding: "2.5rem",
          background: "linear-gradient(135deg, #f6f8fb, #ffffff)",
          borderRadius: "20px",
          border: "1px solid #e2e8f0",
          transition: "transform 0.3s"
        }}>
          <div style={{fontSize: "3rem", marginBottom: "1rem"}}>
            🚀
          </div>
          <h3 style={{
            fontSize: "1.5rem",
            fontWeight: 700,
            marginBottom: "0.75rem",
            color: "#1a1a1a"
          }}>
            Lightning Fast
          </h3>
          <p style={{color: "#4a5568", lineHeight: 1.6}}>
            Experience blazing fast performance with our optimized infrastructure
          </p>
        </div>
        <div key="1" style={{
          padding: "2.5rem",
          background: "linear-gradient(135deg, #f6f8fb, #ffffff)",
          borderRadius: "20px",
          border: "1px solid #e2e8f0",
          transition: "transform 0.3s"
        }}>
          <div style={{fontSize: "3rem", marginBottom: "1rem"}}>
            🔒
          </div>
          <h3 style={{
            fontSize: "1.5rem",
            fontWeight: 700,
            marginBottom: "0.75rem",
            color: "#1a1a1a"
          }}>
            Secure & Safe
          </h3>
          <p style={{color: "#4a5568", lineHeight: 1.6}}>
            Enterprise-grade security to protect your data
          </p>
        </div>
        <div key="2" style={{
          padding: "2.5rem",
          background: "linear-gradient(135deg, #f6f8fb, #ffffff)",
          borderRadius: "20px",
          border: "1px solid #e2e8f0",
          transition: "transform 0.3s"
        }}>
          <div style={{fontSize: "3rem", marginBottom: "1rem"}}>
            📱
          </div>
          <h3 style={{
            fontSize: "1.5rem",
            fontWeight: 700,
            marginBottom: "0.75rem",
            color: "#1a1a1a"
          }}>
            Mobile Ready
          </h3>
          <p style={{color: "#4a5568", lineHeight: 1.6}}>
            Access from anywhere on any device
          </p>
        </div>
        <div key="3" style={{
          padding: "2.5rem",
          background: "linear-gradient(135deg, #f6f8fb, #ffffff)",
          borderRadius: "20px",
          border: "1px solid #e2e8f0",
          transition: "transform 0.3s"
        }}>
          <div style={{fontSize: "3rem", marginBottom: "1rem"}}>
            ⚡
          </div>
          <h3 style={{
            fontSize: "1.5rem",
            fontWeight: 700,
            marginBottom: "0.75rem",
            color: "#1a1a1a"
          }}>
            Real-time Sync
          </h3>
          <p style={{color: "#4a5568", lineHeight: 1.6}}>
            Instant updates across all devices
          </p>
        </div>
        <div key="4" style={{
          padding: "2.5rem",
          background: "linear-gradient(135deg, #f6f8fb, #ffffff)",
          borderRadius: "20px",
          border: "1px solid #e2e8f0",
          transition: "transform 0.3s"
        }}>
          <div style={{fontSize: "3rem", marginBottom: "1rem"}}>
            🎨
          </div>
          <h3 style={{
            fontSize: "1.5rem",
            fontWeight: 700,
            marginBottom: "0.75rem",
            color: "#1a1a1a"
          }}>
            Beautiful Design
          </h3>
          <p style={{color: "#4a5568", lineHeight: 1.6}}>
            Modern interface your team will love
          </p>
        </div>
        <div key="5" style={{
          padding: "2.5rem",
          background: "linear-gradient(135deg, #f6f8fb, #ffffff)",
          borderRadius: "20px",
          border: "1px solid #e2e8f0",
          transition: "transform 0.3s"
        }}>
          <div style={{fontSize: "3rem", marginBottom: "1rem"}}>
            🛠️
          </div>
          <h3 style={{
            fontSize: "1.5rem",
            fontWeight: 700,
            marginBottom: "0.75rem",
            color: "#1a1a1a"
          }}>
            Easy Setup
          </h3>
          <p style={{color: "#4a5568", lineHeight: 1.6}}>
            Get started in minutes
          </p>
        </div>
            </div>
          </div>
        </section>
        
        <section style={ctaSectionStyle}>
          <h2 style={{fontSize: "3rem", fontWeight: 800, marginBottom: "1rem"}}>
            Ready to Get Started?
          </h2>
          <p style={{fontSize: "1.25rem", marginBottom: "2rem", opacity: 0.9}}>
            Join thousands of satisfied users today
          </p>
          <Link href="/signup" style={btnStyle}>
            Start Free Trial
          </Link>
        </section>
      </main>
      
      <Footer />
    </>
  );
}