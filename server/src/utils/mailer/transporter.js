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



export default transporter;