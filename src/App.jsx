// src/App.jsx
import { Routes, Route } from "react-router-dom";
import LandingPage from "./pages/Landing";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      {/* Add more routes as we build them */}
      {/* <Route path="/dashboard" element={<Dashboard />} /> */}
      {/* <Route path="/login" element={<Login />} /> */}
      {/* <Route path="/signup" element={<Signup />} /> */}
    </Routes>
  );
}

export default App;
