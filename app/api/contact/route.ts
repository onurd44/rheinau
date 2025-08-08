// Disable TypeScript checking in this API route.  Nodemailer lacks
// type definitions out of the box, which would otherwise cause
// compilation errors during Next.js builds.
// @ts-nocheck

import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

/**
 * Serverless API route for handling contact form submissions.
 *
 * Expects a JSON payload with `name`, `email`, `phone` and `message`.
 * Uses Nodemailer to send an email to the configured recipient. SMTP
 * credentials must be provided via environment variables. If an
 * error occurs during sending, a 500 response is returned with a
 * generic error message.
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, message } = body;
    if (!name || !email || !message) {
      return NextResponse.json(
        { message: "Bitte füllen Sie alle erforderlichen Felder aus." },
        { status: 400 }
      );
    }
    // Create the transporter. The user must configure SMTP variables in a .env.local file.
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD,
      },
    });
    const toAddress = process.env.CONTACT_EMAIL || "info@rheinau-fs.de";
    const mailOptions = {
      from: `${name} <${email}>`,
      to: toAddress,
      subject: `Neue Kontaktanfrage von ${name}`,
      text: `Name: ${name}\nE‑Mail: ${email}\nTelefon: ${phone || "-"}\n\n${message}`,
    };
    await transporter.sendMail(mailOptions);
    return NextResponse.json({ message: "Nachricht gesendet" });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { message: "Beim Versenden der Nachricht ist ein Fehler aufgetreten." },
      { status: 500 }
    );
  }
}