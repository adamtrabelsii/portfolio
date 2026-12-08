"use server";

import { Resend } from "resend";
import { PERSON } from "@/lib/site";

export type ContactState = { status: "idle" | "success" | "error" | "invalid" };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function field(data: FormData, name: string, max: number) {
  const v = data.get(name);
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

export async function sendContact(_prev: ContactState, data: FormData): Promise<ContactState> {
  // Honeypot: real visitors never see or fill this field. Pretend success so bots learn nothing.
  if (field(data, "company_website", 200)) return { status: "success" };

  const name = field(data, "name", 120);
  const email = field(data, "email", 200);
  const message = field(data, "message", 5000);
  if (!name || !EMAIL_RE.test(email) || message.length < 5) return { status: "invalid" };

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("[contact] RESEND_API_KEY is not set");
    return { status: "error" };
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      // Without a verified domain, Resend only allows onboarding@resend.dev to the account's own address.
      from: process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>",
      to: process.env.CONTACT_TO_EMAIL ?? PERSON.email,
      replyTo: email,
      subject: `Portfolio message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    });
    if (error) {
      console.error("[contact] Resend error", error);
      return { status: "error" };
    }
    return { status: "success" };
  } catch (e) {
    console.error("[contact] send failed", e);
    return { status: "error" };
  }
}
