import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/navbar";
import Header from "./header/header";

// Patient pages
import PatientLogin from "./pages/patient/login";
// You can add PatientSignup and PatientAppointments later

function App() {
  return (
    <Router>
      <Header />
      <Navbar />

      <Routes>
        {/* Home fallback */}
        <Route path="/" element={<div style={{ padding: 20 }}><h1>Welcome to Hospital Portal</h1></div>} />
        
        {/* Patient */}
        <Route path="/patient/login" element={<PatientLogin />} />

        {/* Catch-all for undefined routes */}
        <Route path="*" element={<div style={{ padding: 20 }}><h1>404 Page Not Found</h1></div>} />
      </Routes>
    </Router>
  );
}

export default App;
