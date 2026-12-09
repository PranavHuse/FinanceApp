"use server";

import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY || "");

// Use a verified Resend domain in production. `onboarding@resend.dev` only
// allows deliveries to the Resend account owner's email address.
const FROM_EMAIL =
  process.env.RESEND_FROM_EMAIL || "Finance App <onboarding@resend.dev>";

export async function sendEmail({ to, subject, react }) {
  if (!process.env.RESEND_API_KEY) {
    throw new Error("RESEND_API_KEY is not set");
  }

  try {
    // Resend returns API errors as `{ data: null, error }` instead of throwing,
    // so the error must be checked explicitly.
    const { data, error } = await resend.emails.send({
      from: FROM_EMAIL,
      to,
      subject,
      react,
    });

    if (error) {
      throw new Error(error.message || "Failed to send email via Resend");
    }

    return { success: true, data };
  } catch (error) {
    console.error("Failed to send email:", error);
    throw error;
  }
}
