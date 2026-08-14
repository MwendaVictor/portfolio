import { NextResponse } from "next/server";
import { insertContact } from "@/lib/db";
import { sendAutoReply, sendOwnerNotification } from "@/lib/mailer";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const firstName = String(body.firstName ?? "").trim();
  const lastName = String(body.lastName ?? "").trim();
  const email = String(body.email ?? "").trim();
  const message = String(body.message ?? "").trim();

  if (!firstName || !lastName || !email || !message) {
    return NextResponse.json({ error: "All fields are required." }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Please provide a valid email address." }, { status: 400 });
  }

  try {
    insertContact({ firstName, lastName, email, message });
  } catch (err) {
    console.error("[api/contact] failed to store submission", err);
    return NextResponse.json({ error: "Could not save your message. Please try again." }, { status: 500 });
  }

  const [autoReply, ownerNotice] = await Promise.allSettled([
    sendAutoReply({ to: email, firstName, kind: "message" }),
    sendOwnerNotification({
      subject: `New contact message from ${firstName} ${lastName}`,
      replyTo: email,
      text: `${firstName} ${lastName} (${email}) sent:\n\n${message}`,
    }),
  ]);

  if (autoReply.status === "rejected") console.error("[api/contact] auto-reply failed", autoReply.reason);
  if (ownerNotice.status === "rejected") console.error("[api/contact] owner notification failed", ownerNotice.reason);

  return NextResponse.json({ ok: true });
}
