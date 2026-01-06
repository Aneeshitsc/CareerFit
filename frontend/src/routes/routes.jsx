// import { Routes, Route } from "react-router-dom";
// import SignIn from "../pages/signin";
// import SignUp from "../pages/signup";
// import VerifyEmail from "../pages/VerifyEmail";
// import ForgotPassword from "../pages/ForgotPassword";
// import ResetPassword from "../pages/ResetPassword";
// import Hero from "../components/Hero/Hero";
// import Features from "../components/Features/Features";

// const AppRoutes = () => (
//   <Routes>
//     <Route path="/" element={<><Hero /><Features /></>} />
//     <Route path="/signin" element={<SignIn />} />
//     <Route path="/signup" element={<SignUp />} />
//     <Route path="/verify-email" element={<VerifyEmail />} />
//     <Route path="/forgot-password" element={<ForgotPassword />} />
//     <Route path="/reset-password" element={<ResetPassword />} />
//   </Routes>
// );

// export default AppRoutes;

import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import SignIn from "../pages/signin";
import SignUp from "../pages/signup";
import VerifyEmail from "../pages/VerifyEmail";
import ForgotPassword from "../pages/ForgotPassword";
import ResetPassword from "../pages/ResetPassword";
import Hero from "../components/Hero/Hero";
import Features from "../components/Features/Features";
import Dashboard from "../components/Dashboard/Dashboard";
import { useAuth } from "../context/AuthContext"; // ✅ Ensure AuthContext is set up

const AppRoutes = () => {
  const { user } = useAuth() || {}; // safely handle undefined context

  // Protected route wrapper
  const ProtectedRoute = ({ children }) => {
    if (!user) return <Navigate to="/signin" replace />;
    return children;
  };

  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<><Hero /><Features /></>} />
      <Route path="/signin" element={<SignIn />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/verify-email" element={<VerifyEmail />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />

      {/* Protected route for dashboard */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      {/* Fallback to home */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;
