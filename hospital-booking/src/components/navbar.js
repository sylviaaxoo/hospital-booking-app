
import React from "react";
import "./navbar.css";

function Navbar() {
  return (
    <nav style={{ background: "#333", padding: "10px", color: "white" }}>
      <a href="/" style={{ color: "white", marginRight: 10 }}>Home</a>
      <a href="/patient/login" style={{ color: "white", marginRight: 10 }}>Patient Login</a>
      <a href="/doctor/login" style={{ color: "white" }}>Doctor Login</a>
    </nav>
  );
}

export default Navbar;
