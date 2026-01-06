// // import express from "express";
// // import cors from "cors";
// // import dotenv from "dotenv";
// // import cookieParser from "cookie-parser";
// // import connectDB from "./config/config.js";
// // import authRouter from "./routes/authRoutes.js";
// // import userRouter from "./routes/userRoutes.js";

// // dotenv.config();

// // const app = express();
// // const port = process.env.PORT || 5000;

// // // Connect MongoDB
// // connectDB();

// // // Middleware
// // app.use(express.json());
// // app.use(cookieParser());
// // app.use(
// //   cors({
// //     origin: process.env.CLIENT_URL || "http://localhost:3000",
// //     credentials: true,
// //   })
// // );

// // // Routes
// // app.get("/", (req, res) => {
// //   res.send("✅ Backend running successfully!");
// // });

// // app.use("/api", authRouter);
// // app.use("/api", userRouter);

// // // Start Server
// // app.listen(port, () => {
// //   console.log(`🚀 Server running on http://localhost:${port}`);
// // });
// // import express from "express";
// // import dotenv from "dotenv";
// // import cors from "cors";
// // import cookieParser from "cookie-parser";
// // import connectDB from "./config/config.js";

// // import authRoutes from "./routes/authRoutes.js";
// // import userRoutes from "./routes/userRoutes.js";
// // import resumeRoutes from "./routes/resumeRoutes.js";

// // dotenv.config();

// // const app = express();

// // // ✅ Middlewares
// // app.use(express.json());
// // app.use(cookieParser());

// // // ✅ CORS FIX (Important for Signup/Login)
// // app.use(
// //   cors({
// //     origin: "http://localhost:3000",
// //     credentials: true,
// //     methods: ["GET", "POST", "PUT", "DELETE"],
// //   })
// // );

// // // ✅ Connect to DB
// // connectDB();

// // // ✅ API Routes
// // app.use("/api/auth", authRoutes);
// // app.use("/api/user", userRoutes);
// // app.use("/api/resume", resumeRoutes);

// // // ✅ Server Running
// // const PORT = process.env.PORT || 5000;
// // app.listen(PORT, () =>
// //   console.log(`✅ Server running on http://localhost:${PORT}`)
// // );
// import express from "express";
// import dotenv from "dotenv";
// import cors from "cors";
// import cookieParser from "cookie-parser";
// import connectDB from "./config/config.js";

// import authRoutes from "./routes/authRoutes.js";
// import userRoutes from "./routes/userRoutes.js";
// import resumeRoutes from "./routes/resumeRoutes.js";

// dotenv.config();

// const app = express();

// // ✅ Middlewares
// app.use(express.json());
// app.use(cookieParser());

// // ✅ CORS (allow frontend with credentials)
// app.use(
//   cors({
//     origin: process.env.CLIENT_URL || "http://localhost:3000",
//     credentials: true,
//     methods: ["GET", "POST", "PUT", "DELETE"],
//   })
// );

// // ✅ Connect to DB
// connectDB();

// // ✅ API Routes
// app.use("/api/auth", authRoutes);
// app.use("/api/user", userRoutes);
// app.use("/api/resume", resumeRoutes);

// // ✅ Server Running
// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () =>
//   console.log(`✅ Server running on http://localhost:${PORT}`)
// );
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import connectDB from "./config/config.js";

import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import resumeRoutes from "./routes/resumeRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// ✅ Middlewares
app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:3000",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
  })
);

// ✅ API Routes
app.get("/", (req, res) => res.send("✅ Backend running successfully!"));
app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/resume", resumeRoutes);

// ✅ Test Email Route
app.get("/send-test-email", async (req, res) => {
  try {
    await transporter.sendMail({
      from: process.env.SENDER_EMAIL,
      to: "recipient@example.com", // replace with a real recipient
      subject: "Test Email",
      text: "Hello! This is a test email from your backend.",
    });
    res.send("✅ Test email sent successfully!");
  } catch (err) {
    console.error("❌ Email sending error:", err);
    res.status(500).send("Failed to send email.");
  }
});

// ✅ Start server after DB connection
const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
};

startServer();

// ✅ Optional: Graceful shutdown
import mongoose from "mongoose";
process.on("SIGINT", async () => {
  await mongoose.connection.close();
  console.log("MongoDB connection closed. Server exiting.");
  process.exit(0);
});
