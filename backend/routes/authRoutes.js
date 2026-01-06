// import express from 'express';
// import { 
//   isAuthenticated, 
//   login, 
//   logout, 
//   register, 
//   resetPassword, 
//   sendResetOtp, 
//   sendVerifyOtp, 
//   verifyEmail 
// } from '../controllers/authController.js';

// import userAuth from '../middleware/userAuth.js';

// const authRouter = express.Router();

// authRouter.post('/register', register);
// authRouter.post('/login', login);
// authRouter.post('/logout', logout);
// authRouter.post('/send-verify-otp', userAuth, sendVerifyOtp);
// authRouter.post('/verify-account', userAuth, verifyEmail);
// authRouter.post('/is-auth', userAuth, isAuthenticated);
// authRouter.post('/send-reset-otp', sendResetOtp); // ✅ fixed typo here
// authRouter.post('/reset-password', resetPassword);

// export default authRouter;
import express from "express";
import {
  register,
  login,
  logout,
  sendVerifyOtp,
  verifyEmail,
  isAuthenticated,
  sendResetOtp,
  resetPassword
} from "../controllers/authController.js";

const router = express.Router();

// Auth routes
router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);

// Verification
router.post("/send-verify-otp", sendVerifyOtp);
router.post("/verify-email", verifyEmail);

// Password reset
router.post("/send-reset-otp", sendResetOtp);
router.post("/reset-password", resetPassword);

// Auth check
router.get("/is-auth", isAuthenticated);

export default router;

