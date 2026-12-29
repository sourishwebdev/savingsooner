import { createHash } from "node:crypto";

const RESEND_URL = "https://api.resend.com/emails";
const SEND_TIMEOUT_MS = 10_000;

const FROM = "SavingSooner <hello@savingsooner.org>";
const SUBJECT = "Thanks for signing up for SavingSooner!";

// Never put anything the visitor typed in here. Anyone can enter someone
// else's address, so the form must not be able to send them custom text.
const paragraphs = [
  "Thanks for signing up for SavingSooner!",
  "We got your sign-up for the summer economics bootcamp. We'll email you about dates and next steps.",
  "If you didn't sign up or don't want these emails, just reply and let us know.",
  "The SavingSooner team",
];

const text = paragraphs.join("\n\n");
const html = `<div style="font-family:Arial,sans-serif;font-size:16px;line-height:1.5;color:#16165c">${paragraphs
  .map((paragraph) => `<p>${paragraph}</p>`)
  .join("")}</div>`;

/** Emails a thank-you. Failures are logged without the address, never thrown. */
export async function sendThankYouEmail(to: string): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("Thank-you email skipped: RESEND_API_KEY is not set");
    return;
  }

  // Resend ignores repeats of the same key for 24 hours, so signing up twice
  // in a day sends one email.
  const addressHash = createHash("sha256").update(to.toLowerCase()).digest("hex");

  try {
    const response = await fetch(RESEND_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `signup-thank-you/${addressHash}`,
      },
      body: JSON.stringify({
        from: FROM,
        to: [to.toLowerCase()],
        subject: SUBJECT,
        text,
        html,
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(SEND_TIMEOUT_MS),
    });
    if (!response.ok) {
      console.error(`Thank-you email failed: HTTP ${response.status}`);
    }
  } catch (error) {
    console.error(
      `Thank-you email failed: ${error instanceof Error ? error.name : "unknown"}`,
    );
  }
}
