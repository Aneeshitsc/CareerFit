// // // import nodemailer from "nodemailer";
// // // import dotenv from "dotenv";
// // // dotenv.config();

// // // const transporter = nodemailer.createTransport({
// // //   host: "smtp-relay.brevo.com",
// // //   port: 587,
// // //   secure: false,
// // //   auth: {
// // //     user: process.env.SMTP_USER,
// // //     pass: process.env.SMTP_PASS,
// // //   },
// // // });

// // // // ✅ Optional: verify SMTP connection
// // // transporter.verify((error, success) => {
// // //   if (error) console.error("Nodemailer Error:", error);
// // //   else console.log("✅ SMTP Connected Successfully");
// // // });

// // // export default transporter;
// // import nodemailer from "nodemailer";
// // import dotenv from "dotenv";
// // dotenv.config();

// // // Create the transporter
// // const transporter = nodemailer.createTransport({
// //   host: "smtp-relay.brevo.com",
// //   port: 587,          // Use 465 if 587 is blocked
// //   secure: false,      // true if using port 465
// //   auth: {
// //     user: process.env.SMTP_USER,
// //     pass: process.env.SMTP_PASS,
// //   },
// //   logger: true,       // Log all SMTP activity
// //   debug: true,        // Show detailed debug info
// // });

// // // Verify SMTP connection
// // transporter.verify()
// //   .then(() => console.log("✅ SMTP Connected Successfully"))
// //   .catch((error) => console.error("❌ Nodemailer Connection Error:", error));

// // // Export transporter for sending emails elsewhere
// // export default transporter;

// import nodemailer from "nodemailer";
// import dotenv from "dotenv";
// dotenv.config();

// // Create transporter
// const transporter = nodemailer.createTransport({
//   host: "smtp-relay.brevo.com",
//   port: 465,         // Use 465 for SSL/TLS if 587 fails
//   secure: true,      // true for port 465, false for 587
//   auth: {
//     user: process.env.SMTP_USER,
//     pass: process.env.SMTP_PASS,
//   },
//   logger: true,      // logs all SMTP activity
//   debug: true,       // shows debug info
// });

// // Verify SMTP connection
// transporter.verify()
//   .then(() => console.log("✅ SMTP Connected Successfully"))
//   .catch(err => console.error("❌ Nodemailer Connection Error:", err));

// export default transporter;
import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config({quiet: true});

const transporter = nodemailer.createTransport({
  host: "smtp-relay.brevo.com",
  port: 587,       // Use 465 for SSL/TLS, 587 with secure: false is optional
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  }
});

export default transporter;
