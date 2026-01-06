import React, { useState } from "react";
import axios from "axios";
import "./Auth.css";

const VerifyEmail = () => {
  const [otp, setOtp] = useState("");
  const [userId, setUserId] = useState("");
  const [loading, setLoading] = useState(false);

  const sendOtp = async () => {
    try {
      const res = await axios.post("http://localhost:3000/api/send-verify-otp", { userId }, { withCredentials: true });
      alert(res.data.message);
    } catch (error) {
      console.error(error);
      alert("Failed to send OTP");
    }
  };

  const verifyOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post("http://localhost:3000/api/verify-account", { userId, otp }, { withCredentials: true });
      alert(res.data.message);
    } catch (error) {
      console.error(error);
      alert("Verification failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <h2>Verify Your Email</h2>
      <form onSubmit={verifyOtp}>
        <input type="text" placeholder="User ID" value={userId} onChange={(e) => setUserId(e.target.value)} required />
        <input type="text" placeholder="Enter OTP" value={otp} onChange={(e) => setOtp(e.target.value)} required />
        <button type="submit" disabled={loading}>{loading ? "Verifying..." : "Verify Email"}</button>
      </form>
      <p>
        Didn’t get OTP? <button type="button" onClick={sendOtp}>Resend OTP</button>
      </p>
    </div>
  );
};

export default VerifyEmail;
