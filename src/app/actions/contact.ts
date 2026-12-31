"use server";

import { headers } from "next/headers";
import { profile } from "@/data/profile";
import { contactSchema, type ContactField, type ContactState } from "@/lib/contact";
import { allow } from "@/lib/rate-limit";

const MIN_FILL_MS = 2500;
const sent: ContactState = {
  status: "sent",
  message: "Thank you. Your message is on its way, and I’ll reply by email.",
};

export async function sendMessage(_: ContactState, form: FormData): Promise<ContactState> {
  const raw = Object.fromEntries(
    (["name", "email", "topic", "message"] satisfies ContactField[]).map((k) => [k, String(form.get(k) ?? "")]),
  ) as Record<ContactField, string>;

  // Bots fill the hidden field. They get the normal reply, so they learn nothing.
  if (form.get("company_website")) return sent;

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    const errors: ContactState["errors"] = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0] as ContactField;
      errors[field] ??= issue.message;
    }
    return { status: "invalid", message: "Please check the highlighted fields.", errors, values: raw };
  }

  const elapsed = Number(form.get("elapsed"));
  if (form.get("elapsed") && elapsed < MIN_FILL_MS) {
    return { status: "failed", message: "That was very quick. Please press send once more.", values: raw };
  }

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (!allow(ip)) {
    return {
      status: "failed",
      message: `That’s several messages in a short time. Please wait a few minutes, or email ${profile.email}.`,
      values: raw,
    };
  }

  const unavailable: ContactState = {
    status: "failed",
    message: `Your message couldn’t be sent from here. Please email ${profile.email} instead. Your text is still in the form.`,
    values: raw,
  };

  const { RESEND_API_KEY: key, CONTACT_FROM_EMAIL: from, CONTACT_TO_EMAIL: to } = process.env;
  if (!key || !from) {
    console.error("Contact form: RESEND_API_KEY and CONTACT_FROM_EMAIL must be set.");
    return unavailable;
  }

  const { name, email, topic, message } = parsed.data;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to || profile.email],
        reply_to: email,
        subject: `${topic}: ${name.replace(/[\r\n]+/g, " ")}`,
        text: `${message}\n\n${name}\n${email}\nTopic: ${topic}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (res.ok) return sent;
    console.error(`Contact form: Resend answered ${res.status}.`);
  } catch (error) {
    console.error("Contact form: Resend could not be reached.", error);
  }
  return unavailable;
}
