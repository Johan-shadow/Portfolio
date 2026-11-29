import nodemailer from "nodemailer";
import { NextRequest, NextResponse } from "next/server";
import { en } from "@/lib/i18n/en";

export async function POST(req: NextRequest) {
  try {
    const { name, email, message } = await req.json();

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      // Always send from your own address so the provider accepts it.
      from: `"${name}" <${process.env.SMTP_USER}>`,
      // Reply goes straight back to the visitor.
      replyTo: email,
      to: process.env.MY_EMAIL,
      subject: en.email.subject,
      text: message,
      html: `<p>${message}</p><p>${en.email.senderLabel}: ${name} - ${email}</p>`,
    });

    return NextResponse.json({ success: true });
  } catch (err: any) {
    console.error("Email error:", err);
    return NextResponse.json({ success: false, error: err.message });
  }
}
