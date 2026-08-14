import nodemailer from "nodemailer";
import { personal } from "@/data/content";

const ownerEmail = process.env.OWNER_EMAIL || personal.email;

function getTransporter() {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  if (!user || !pass) return null;

  return nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
  });
}

export async function sendAutoReply({
  to,
  firstName,
  kind,
}: {
  to: string;
  firstName: string;
  kind: "message" | "project request";
}) {
  const transporter = getTransporter();
  if (!transporter) {
    console.warn("[mailer] GMAIL_USER / GMAIL_APP_PASSWORD not set — skipping auto-reply email.");
    return { sent: false as const };
  }

  await transporter.sendMail({
    from: `"${personal.name}" <${process.env.GMAIL_USER}>`,
    to,
    envelope: { from: process.env.GMAIL_USER, to },
    subject: `Thanks for reaching out, ${firstName}!`,
    text: `Hi ${firstName},\n\nThanks for your ${kind} — I've received it and I'm currently reviewing it. I'll get back to you within 1-2 business days.\n\nBest,\n${personal.name}\n${personal.title}\n\n(If this landed in spam/promotions, marking it "Not spam" helps future replies reach your inbox.)`,
  });

  return { sent: true as const };
}

export async function sendOwnerNotification({
  subject,
  text,
  replyTo,
  attachments,
}: {
  subject: string;
  text: string;
  replyTo?: string;
  attachments?: { filename: string; content: Buffer; contentType?: string }[];
}) {
  const transporter = getTransporter();
  if (!transporter) {
    console.warn("[mailer] GMAIL_USER / GMAIL_APP_PASSWORD not set — skipping owner notification email.");
    return { sent: false as const };
  }

  await transporter.sendMail({
    from: `"${personal.name} Portfolio" <${process.env.GMAIL_USER}>`,
    to: ownerEmail,
    envelope: { from: process.env.GMAIL_USER, to: ownerEmail },
    replyTo,
    subject,
    text,
    attachments,
  });

  return { sent: true as const };
}
