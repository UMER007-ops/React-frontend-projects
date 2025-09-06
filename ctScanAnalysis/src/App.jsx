import React from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import LandingPage from "./pages/Landing"; // Home page
import Signup from "./pages/Signup"; // Signup page
import Login from "./pages/Login"; // Login page
import Dashboard from "./pages/Dashboard"; // Dashboard page
import History from "./pages/History"; // Dashboard page
import Settings from "./pages/Settings"; // Dashboard page
import Reminders from "./pages/Reminders"; // Dashboard page
import Report from "./pages/Report"; // Reports page
import Subscription from "./pages/Subscription"; // Subscription page

const App = () => {

  return (
    <>
      {/* Routes */}
      <Routes>
        {/* Routes without Navbar */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Routes with Navbar */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/history" element={<History />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/reminders" element={<Reminders />} />
        <Route path="/generateReport" element={<Report />} />
        <Route path="/subscription" element={<Subscription />} />
      </Routes>
    </>
  );
};

// Wrap App with BrowserRouter directly here
export default function Root() {
  return (
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );
}
