import nodemailer from "nodemailer";
import { env } from "../config/env";

const transporter = nodemailer.createTransport({
  host: env.SMTP_HOST,
  port: env.SMTP_PORT,
  secure: env.SMTP_PORT === 465,
  auth: {
    user: env.SMTP_USER,
    pass: env.SMTP_PASS,
  },
});

export const emailService = {
  async sendVerificationEmail(to: string, token: string): Promise<void> {
    const link = `${env.FRONTEND_URL}/verify-email?token=${token}`;
    await transporter.sendMail({
      from: env.SMTP_FROM,
      to,
      subject: "Verify your DEYAR account | تحقق من حسابك في ديار",
      html: `
        <div style="font-family:sans-serif;max-width:600px;margin:0 auto">
          <div style="background:#1A3C6E;padding:24px;text-align:center">
            <h1 style="color:#fff;margin:0">DEYAR</h1>
          </div>
          <div style="padding:32px">
            <h2>Verify your email address</h2>
            <p>Click the button below to verify your email and activate your account.</p>
            <a href="${link}" style="display:inline-block;background:#1A3C6E;color:#fff;padding:12px 24px;border-radius:6px;text-decoration:none">Verify Email</a>
            <p style="color:#666;font-size:12px;margin-top:24px">Link expires in 24 hours.</p>
          </div>
        </div>`,
    });
  },

  async sendPasswordResetEmail(to: string, token: string): Promise<void> {
    const link = `${env.FRONTEND_URL}/reset-password?token=${token}`;
    await transporter.sendMail({
      from: env.SMTP_FROM,
      to,
      subject: "Reset your DEYAR password | إعادة تعيين كلمة المرور",
      html: `
        <div style="font-family:sans-serif;max-width:600px;margin:0 auto">
          <div style="background:#1A3C6E;padding:24px;text-align:center">
            <h1 style="color:#fff;margin:0">DEYAR</h1>
          </div>
          <div style="padding:32px">
            <h2>Reset your password</h2>
            <p>Click the button below to set a new password. This link expires in 1 hour.</p>
            <a href="${link}" style="display:inline-block;background:#1A3C6E;color:#fff;padding:12px 24px;border-radius:6px;text-decoration:none">Reset Password</a>
          </div>
        </div>`,
    });
  },

  async sendBookingCreatedEmail(
    to: string,
    bookingRef: string,
    propertyTitle: string,
    unitIdentifier: string,
  ): Promise<void> {
    await transporter.sendMail({
      from: env.SMTP_FROM,
      to,
      subject: `Booking Confirmed: ${bookingRef} | تأكيد الحجز: ${bookingRef}`,
      html: `
        <div style="font-family:sans-serif;max-width:600px;margin:0 auto">
          <div style="background:#1A3C6E;padding:24px;text-align:center">
            <h1 style="color:#fff;margin:0">DEYAR</h1>
          </div>
          <div style="padding:32px">
            <h2>Your booking has been submitted</h2>
            <p><strong>Reference:</strong> ${bookingRef}</p>
            <p><strong>Property:</strong> ${propertyTitle}</p>
            <p><strong>Unit:</strong> ${unitIdentifier}</p>
            <p>Our team will review your booking and confirm shortly.</p>
          </div>
        </div>`,
    });
  },

  async sendBookingStatusEmail(
    to: string,
    bookingRef: string,
    status: string,
  ): Promise<void> {
    await transporter.sendMail({
      from: env.SMTP_FROM,
      to,
      subject: `Booking Update: ${bookingRef} | تحديث الحجز: ${bookingRef}`,
      html: `
        <div style="font-family:sans-serif;max-width:600px;margin:0 auto">
          <div style="background:#1A3C6E;padding:24px;text-align:center">
            <h1 style="color:#fff;margin:0">DEYAR</h1>
          </div>
          <div style="padding:32px">
            <h2>Booking status updated</h2>
            <p><strong>Reference:</strong> ${bookingRef}</p>
            <p><strong>New Status:</strong> ${status}</p>
          </div>
        </div>`,
    });
  },
};
