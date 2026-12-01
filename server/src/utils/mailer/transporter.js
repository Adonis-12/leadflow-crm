import dotenv from "dotenv";
dotenv.config();
import nodemailer from "nodemailer";

// Create a transporter using SMTP
const transporter = nodemailer.createTransport({
  service : "gmail",
  auth: {
    user: (process.env.SMTP_USER).toString(),
    pass: (process.env.SMTP_PASSWORD).toString(),
  },
});

try {
  await transporter.verify();
  console.log("Server is ready to take our messages");
} catch (err) {
  console.error("Verification failed:", err);
}


export default transporter;