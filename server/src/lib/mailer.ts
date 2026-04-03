import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT) || 465,
  secure: process.env.SMTP_SECURE === "true",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

const FROM = `"Olusam Civil" <${process.env.SMTP_USER}>`;
const ADMIN = process.env.ADMIN_EMAIL!;

// ── Booking emails ────────────────────────────────────────────────────────────

export async function sendBookingConfirmation(b: {
  name: string; email: string; service: string;
  consultationType: string; date: string; time: string;
}) {
  // To client
  await transporter.sendMail({
    from: FROM,
    to: b.email,
    subject: "Your Consultation Booking – Olusam Civil",
    html: `
      <p>Dear ${b.name},</p>
      <p>Your consultation has been received and is <strong>pending confirmation</strong>.</p>
      <table cellpadding="8" style="border-collapse:collapse;font-family:sans-serif;font-size:14px">
        <tr><td><strong>Service</strong></td><td>${b.service}</td></tr>
        <tr><td><strong>Type</strong></td><td>${b.consultationType}</td></tr>
        <tr><td><strong>Date</strong></td><td>${b.date}</td></tr>
        <tr><td><strong>Time</strong></td><td>${b.time} (WAT)</td></tr>
      </table>
      <p>Our team will confirm within 2 business hours.</p>
      <p>— Olusam Civil Construction Co. Ltd<br/>
      📍 13, Jimoh Street, Alagbado, Lagos, Nigeria<br/>
      📞 +234 808 322 0355<br/>
      ✉️ info@olusamccc.qzz.io</p>
    `,
  });

  // To admin
  await transporter.sendMail({
    from: FROM,
    to: ADMIN,
    subject: `New Booking: ${b.name} – ${b.service}`,
    html: `
      <p>New consultation booking received.</p>
      <table cellpadding="8" style="border-collapse:collapse;font-family:sans-serif;font-size:14px">
        <tr><td><strong>Name</strong></td><td>${b.name}</td></tr>
        <tr><td><strong>Email</strong></td><td>${b.email}</td></tr>
        <tr><td><strong>Service</strong></td><td>${b.service}</td></tr>
        <tr><td><strong>Type</strong></td><td>${b.consultationType}</td></tr>
        <tr><td><strong>Date</strong></td><td>${b.date} at ${b.time}</td></tr>
      </table>
    `,
  });
}

// ── Contact email ─────────────────────────────────────────────────────────────

export async function sendContactNotification(c: {
  name: string; email: string; phone?: string;
  projectType?: string; message: string;
}) {
  // To client
  await transporter.sendMail({
    from: FROM,
    to: c.email,
    subject: "We received your message – Olusam Civil",
    html: `
      <p>Dear ${c.name},</p>
      <p>Thank you for reaching out. We have received your message and will respond within 24 hours.</p>
      <p>— Olusam Civil Construction Co. Ltd<br/>
      📍 13, Jimoh Street, Alagbado, Lagos, Nigeria<br/>
      📞 +234 808 322 0355<br/>
      ✉️ info@olusamccc.qzz.io</p>
    `,
  });

  // To admin
  await transporter.sendMail({
    from: FROM,
    to: ADMIN,
    subject: `New Contact Message: ${c.name}`,
    html: `
      <p><strong>Name:</strong> ${c.name}</p>
      <p><strong>Email:</strong> ${c.email}</p>
      <p><strong>Phone:</strong> ${c.phone ?? "—"}</p>
      <p><strong>Project Type:</strong> ${c.projectType ?? "—"}</p>
      <hr/>
      <p>${c.message.replace(/\n/g, "<br/>")}</p>
    `,
  });
}
