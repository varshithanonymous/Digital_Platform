"use client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    await fetch("/api/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });
    
    setLoading(false);
    setSuccess(true);
    setForm({ name: "", email: "", message: "" });
  };

  const heroStyle = {
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    color: "white",
    textAlign: "center",
    padding: "6rem 2rem 4rem",
    paddingTop: "calc(6rem + 80px)"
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

  const textareaStyle = {
    width: "100%",
    padding: "0.875rem",
    border: "2px solid #e2e8f0",
    borderRadius: "10px",
    fontSize: "1rem",
    fontFamily: "inherit"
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

  return (
    <>
      <Navbar />
      
      <main>
        <section style={heroStyle}>
          <h1 style={{fontSize: "4rem", fontWeight: 900, marginBottom: "1rem"}}>
            Get in Touch
          </h1>
          <p style={{fontSize: "1.5rem", opacity: 0.9}}>
            We&apos;d love to hear from you
          </p>
        </section>
        
        <section style={{padding: "4rem 2rem", background: "white"}}>
          <div style={{maxWidth: "600px", margin: "0 auto"}}>
            {success ? (
              <div style={{textAlign: "center", padding: "3rem"}}>
                <div style={{fontSize: "4rem", color: "#10b981", marginBottom: "1rem"}}>
                  ✓
                </div>
                <h2 style={{fontSize: "2rem", fontWeight: 800, marginBottom: "1rem"}}>
                  Thank You!
                </h2>
                <p style={{color: "#4a5568", marginBottom: "2rem"}}>
                  We&apos;ll get back to you soon.
                </p>
                <button
                  onClick={() => setSuccess(false)}
                  style={buttonStyle}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={formStyle}>
                <div>
                  <label style={labelStyle}>Name</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({...form, name: e.target.value})}
                    required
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
                    style={inputStyle}
                  />
                </div>
                
                <div>
                  <label style={labelStyle}>Message</label>
                  <textarea
                    value={form.message}
                    onChange={(e) => setForm({...form, message: e.target.value})}
                    required
                    rows="5"
                    style={textareaStyle}
                  />
                </div>
                
                <button type="submit" disabled={loading} style={buttonStyle}>
                  {loading ? "Sending..." : "Send Message"}
                </button>
              </form>
            )}
          </div>
        </section>
      </main>
      
      <Footer />
    </>
  );
}