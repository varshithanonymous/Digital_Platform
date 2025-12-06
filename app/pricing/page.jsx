"use client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function Pricing() {
  const heroStyle = {
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    color: "white",
    textAlign: "center",
    padding: "6rem 2rem 4rem",
    paddingTop: "calc(6rem + 80px)"
  };

  const gridStyle = {
    maxWidth: "1200px",
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "2rem",
    padding: "4rem 2rem"
  };

  return (
    <>
      <Navbar />
      
      <main>
        <section style={heroStyle}>
          <h1 style={{fontSize: "4rem", fontWeight: 900, marginBottom: "1rem"}}>
            Simple, Transparent Pricing
          </h1>
          <p style={{fontSize: "1.5rem", opacity: 0.9}}>
            Choose the perfect plan for your needs
          </p>
        </section>
        
        <section style={{padding: "4rem 2rem", background: "white"}}>
          <div style={gridStyle}>
        <div key="0" style={{
          background: "white",
          border: "2px solid #e2e8f0",
          borderRadius: "20px",
          padding: "2.5rem",
          position: "relative",
          boxShadow: "none"
        }}>

          
          <h3 style={{
            fontSize: "1.5rem",
            fontWeight: 700,
            marginBottom: "1rem",
            color: "#1a1a1a"
          }}>
            Free
          </h3>
          
          <div style={{marginBottom: "1.5rem"}}>
            <span style={{fontSize: "4rem", fontWeight: 900, color: "#1a1a1a"}}>
              $0
            </span>
            <span style={{fontSize: "1.125rem", color: "#718096"}}>
              /forever
            </span>
          </div>
          
          <ul style={{listStyle: "none", marginBottom: "2rem"}}>
              <li key="0" style={{
                padding: "0.75rem 0",
                color: "#2d3748",
                borderBottom: "1px solid #e2e8f0"
              }}>
                ✓ 5 Projects
              </li>
              <li key="1" style={{
                padding: "0.75rem 0",
                color: "#2d3748",
                borderBottom: "1px solid #e2e8f0"
              }}>
                ✓ 1GB Storage
              </li>
              <li key="2" style={{
                padding: "0.75rem 0",
                color: "#2d3748",
                borderBottom: "1px solid #e2e8f0"
              }}>
                ✓ Community Support
              </li>
          </ul>
          
          <Link href="/signup" style={{
            display: "block",
            width: "100%",
            padding: "1rem",
            background: "linear-gradient(135deg, #667eea, #764ba2)",
            color: "white",
            textAlign: "center",
            textDecoration: "none",
            borderRadius: "12px",
            fontWeight: 700
          }}>
            Get Started
          </Link>
        </div>
        <div key="1" style={{
          background: "white",
          border: "2px solid #667eea",
          borderRadius: "20px",
          padding: "2.5rem",
          position: "relative",
          boxShadow: "0 10px 30px rgba(102, 126, 234, 0.2)"
        }}>
          <div style={{
            position: "absolute",
            top: "-12px",
            right: "20px",
            background: "linear-gradient(135deg, #667eea, #764ba2)",
            color: "white",
            padding: "0.5rem 1rem",
            borderRadius: "20px",
            fontSize: "0.875rem",
            fontWeight: 700
          }}>
            Most Popular
          </div>
          
          <h3 style={{
            fontSize: "1.5rem",
            fontWeight: 700,
            marginBottom: "1rem",
            color: "#1a1a1a"
          }}>
            Pro
          </h3>
          
          <div style={{marginBottom: "1.5rem"}}>
            <span style={{fontSize: "4rem", fontWeight: 900, color: "#1a1a1a"}}>
              $29
            </span>
            <span style={{fontSize: "1.125rem", color: "#718096"}}>
              /month
            </span>
          </div>
          
          <ul style={{listStyle: "none", marginBottom: "2rem"}}>
              <li key="0" style={{
                padding: "0.75rem 0",
                color: "#2d3748",
                borderBottom: "1px solid #e2e8f0"
              }}>
                ✓ Unlimited Projects
              </li>
              <li key="1" style={{
                padding: "0.75rem 0",
                color: "#2d3748",
                borderBottom: "1px solid #e2e8f0"
              }}>
                ✓ 50GB Storage
              </li>
              <li key="2" style={{
                padding: "0.75rem 0",
                color: "#2d3748",
                borderBottom: "1px solid #e2e8f0"
              }}>
                ✓ Priority Support
              </li>
              <li key="3" style={{
                padding: "0.75rem 0",
                color: "#2d3748",
                borderBottom: "1px solid #e2e8f0"
              }}>
                ✓ Advanced Analytics
              </li>
          </ul>
          
          <Link href="/signup" style={{
            display: "block",
            width: "100%",
            padding: "1rem",
            background: "linear-gradient(135deg, #667eea, #764ba2)",
            color: "white",
            textAlign: "center",
            textDecoration: "none",
            borderRadius: "12px",
            fontWeight: 700
          }}>
            Get Started
          </Link>
        </div>
        <div key="2" style={{
          background: "white",
          border: "2px solid #e2e8f0",
          borderRadius: "20px",
          padding: "2.5rem",
          position: "relative",
          boxShadow: "none"
        }}>

          
          <h3 style={{
            fontSize: "1.5rem",
            fontWeight: 700,
            marginBottom: "1rem",
            color: "#1a1a1a"
          }}>
            Enterprise
          </h3>
          
          <div style={{marginBottom: "1.5rem"}}>
            <span style={{fontSize: "4rem", fontWeight: 900, color: "#1a1a1a"}}>
              $99
            </span>
            <span style={{fontSize: "1.125rem", color: "#718096"}}>
              /month
            </span>
          </div>
          
          <ul style={{listStyle: "none", marginBottom: "2rem"}}>
              <li key="0" style={{
                padding: "0.75rem 0",
                color: "#2d3748",
                borderBottom: "1px solid #e2e8f0"
              }}>
                ✓ Everything in Pro
              </li>
              <li key="1" style={{
                padding: "0.75rem 0",
                color: "#2d3748",
                borderBottom: "1px solid #e2e8f0"
              }}>
                ✓ Unlimited Storage
              </li>
              <li key="2" style={{
                padding: "0.75rem 0",
                color: "#2d3748",
                borderBottom: "1px solid #e2e8f0"
              }}>
                ✓ 24/7 Phone Support
              </li>
              <li key="3" style={{
                padding: "0.75rem 0",
                color: "#2d3748",
                borderBottom: "1px solid #e2e8f0"
              }}>
                ✓ Custom Integration
              </li>
          </ul>
          
          <Link href="/signup" style={{
            display: "block",
            width: "100%",
            padding: "1rem",
            background: "linear-gradient(135deg, #667eea, #764ba2)",
            color: "white",
            textAlign: "center",
            textDecoration: "none",
            borderRadius: "12px",
            fontWeight: 700
          }}>
            Get Started
          </Link>
        </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </>
  );
}