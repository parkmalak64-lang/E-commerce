import nodemailer from "nodemailer";
import { emailTemplate } from "./emailTemplate.js";
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PASS,
  },
  tls: {
    rejectUnauthorized: false
  }
});

export const sendMail = async (email, type) => {
  const token = jwt.sign({ email }, process.env.EMAIL_SECRET, { expiresIn: '1h' });
  const url = `http://localhost:3000/api/users/verify/${token}`;

  const info = await transporter.sendMail({
    from: `"E-commerce API" <${process.env.GMAIL_USER}>`,
    to: email,
    subject: type === 'confirm' ? "Please Verify Your Email" : "Password Reset",
    html: emailTemplate(url),
  });

  console.log("Message sent:", info.messageId);
};