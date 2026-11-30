"use server";

import { siteConfig } from "@/lib/site-config";

export type ContactState = {
  status: "idle" | "success" | "error" | "fallback";
  message: string;
  errors?: Partial<Record<"name" | "email" | "service" | "details", string>>;
  mailto?: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Honeypot: real visitors never fill this hidden field
  if (String(formData.get("website") ?? "").trim()) {
    return { status: "success", message: "Thanks! Your message has been sent." };
  }

  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const company = String(formData.get("company") ?? "").trim();
  const service = String(formData.get("service") ?? "").trim();
  const budget = String(formData.get("budget") ?? "").trim();
  const details = String(formData.get("details") ?? "").trim();

  const errors: ContactState["errors"] = {};
  if (name.length < 2) errors.name = "Enter your name.";
  if (!EMAIL_RE.test(email)) errors.email = "Enter a valid email address, like name@company.com.";
  if (!service) errors.service = "Choose the service you need.";
  if (details.length < 10) errors.details = "Tell us a little about the project (at least 10 characters).";
  if (Object.keys(errors).length) {
    return { status: "error", message: "Some details need attention.", errors };
  }

  const subject = `New enquiry: ${service} from ${name}`;
  const body = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Company: ${company || "Not provided"}`,
    `Service: ${service}`,
    `Budget: ${budget || "Not provided"}`,
    "",
    "Project details:",
    details,
  ].join("\n");

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL || siteConfig.email;

  if (!apiKey) {
    // No email service configured yet: hand off to the visitor's email app instead.
    const mailto = `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    return {
      status: "fallback",
      message: `Your email app should open with the message ready to send. If it doesn't, email us at ${siteConfig.email}.`,
      mailto,
    };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || "Freelancing Agency <onboarding@resend.dev>",
        to: [to],
        reply_to: email,
        subject,
        text: body,
      }),
    });
    if (!res.ok) throw new Error(`Resend responded ${res.status}`);
    return { status: "success", message: "Message sent. Thanks for getting in touch, we'll reply by email soon." };
  } catch (err) {
    console.error("Contact form delivery failed:", err);
    return {
      status: "error",
      message: `The message couldn't be sent. Try again, or email us directly at ${siteConfig.email}.`,
    };
  }
}
