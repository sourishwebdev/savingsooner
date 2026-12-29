import { createHash } from "node:crypto";
import { html, subject, text } from "@/lib/thank-you-email-content";

const RESEND_URL = "https://api.resend.com/emails";
const SEND_TIMEOUT_MS = 10_000;

const FROM = "SavingSooner <hello@savingsooner.org>";

/** Emails a thank-you. Failures are logged without the address, never thrown. */
export async function sendThankYouEmail(to: string): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("Thank-you email skipped: RESEND_API_KEY is not set");
    return;
  }

  const payload = JSON.stringify({
    from: FROM,
    to: [to.toLowerCase()],
    subject,
    text,
    html,
  });
  // Resend ignores repeats of the same key for 24 hours, so signing up twice
  // in a day sends one email. Hashing the whole payload means an edited email
  // gets a new key, because Resend rejects an old key with new content.
  const payloadHash = createHash("sha256").update(payload).digest("hex");

  try {
    const response = await fetch(RESEND_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `signup-thank-you/${payloadHash}`,
      },
      body: payload,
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
