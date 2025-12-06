import Link from "next/link";

export default function Footer() {
  const footerStyle = {
    background: "#1a1a1a",
    color: "white",
    padding: "3rem 0 1rem",
    marginTop: "5rem"
  };

  const containerStyle = {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 2rem",
    textAlign: "center"
  };

  const titleStyle = {
    fontSize: "1.5rem",
    marginBottom: "0.5rem"
  };

  const subtitleStyle = {
    color: "#a0aec0",
    marginBottom: "2rem"
  };

  const bottomStyle = {
    borderTop: "1px solid #2d3748",
    paddingTop: "2rem",
    color: "#a0aec0"
  };

  return (
    <footer style={footerStyle}>
      <div style={containerStyle}>
        <h3 style={titleStyle}>Digital Platform</h3>
        <p style={subtitleStyle}>Your complete solution</p>
        <div style={bottomStyle}>
          <p>© 2024 Digital Platform. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}