import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { Resend } from "resend";
import {
  checkContactRateLimit,
  validateContactPayload,
} from "@/lib/contact";

function getClientIp(value: string | null): string {
  if (!value) {
    return "unknown";
  }

  const first = value.split(",")[0]?.trim();
  return first || "unknown";
}

export async function POST(request: Request) {
  const headerStore = await headers();
  const ip = getClientIp(
    headerStore.get("x-forwarded-for") || headerStore.get("x-real-ip"),
  );

  const limit = checkContactRateLimit(ip);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        error: "Trop de tentatives. Merci de reessayer dans quelques minutes.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSeconds) },
      },
    );
  }

  const payload = await request.json().catch(() => null);
  const parsed = validateContactPayload(payload);

  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Le formulaire est invalide.",
        details: parsed.error.flatten(),
      },
      { status: 400 },
    );
  }

  if (parsed.data.website) {
    return NextResponse.json({ success: true });
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL || "Site Antoine Dubos <onboarding@resend.dev>";

  if (!resendApiKey || !toEmail) {
    return NextResponse.json(
      {
        error:
          "Service contact indisponible (RESEND_API_KEY ou CONTACT_TO_EMAIL manquant).",
      },
      { status: 503 },
    );
  }

  const resend = new Resend(resendApiKey);

  const { firstName, lastName, email, message } = parsed.data;

  try {
    await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `Nouveau message site: ${firstName} ${lastName}`,
      text: [
        `Prenom: ${firstName}`,
        `Nom: ${lastName}`,
        `Email: ${email}`,
        "",
        "Message:",
        message,
      ].join("\n"),
    });
  } catch {
    return NextResponse.json(
      { error: "Envoi impossible pour le moment." },
      { status: 502 },
    );
  }

  return NextResponse.json({ success: true });
}
