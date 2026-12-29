"use server";

import { after } from "next/server";
import {
  fieldLimits,
  gradeOptions,
  trapField,
  type SignupState,
} from "@/lib/signup";
import { sendThankYouEmail } from "@/lib/thank-you-email";

const SHEET_TIMEOUT_MS = 15_000;

const sendError: SignupState = {
  status: "error",
  message:
    "Something went wrong and we couldn't confirm your sign-up. Please try again in a few minutes.",
};

function readField(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

/** Checks a sign-up and adds it to the team's Google Sheet. */
export async function submitSignup(formData: FormData): Promise<SignupState> {
  if (readField(formData, trapField)) return sendError;

  const school = readField(formData, "school");
  const grade = readField(formData, "grade");
  const email = readField(formData, "email");
  const message = readField(formData, "message");

  if (!school || school.length > fieldLimits.school) {
    return { status: "error", message: "Please enter your school's name." };
  }
  if (!gradeOptions.some((option) => option === grade)) {
    return { status: "error", message: "Please select your rising grade." };
  }
  if (
    email.length > fieldLimits.email ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) {
    return { status: "error", message: "Please enter a valid email address." };
  }
  if (message.length > fieldLimits.message) {
    return {
      status: "error",
      message: `Please keep your message under ${fieldLimits.message} characters.`,
    };
  }

  const url = process.env.SIGNUP_SHEET_URL;
  const secret = process.env.SIGNUP_SHEET_SECRET;
  if (!url || !secret) {
    console.error("Sign-up failed: SIGNUP_SHEET_URL or SIGNUP_SHEET_SECRET is not set");
    return sendError;
  }

  // Log only the reason for a failure, never what the student typed.
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret, school, grade, email, message }),
      cache: "no-store",
      signal: AbortSignal.timeout(SHEET_TIMEOUT_MS),
    });
    // Apps Script answers 200 even when it fails, so only `ok: true` counts.
    const result: unknown = response.ok
      ? await response.json().catch(() => null)
      : null;
    const saved =
      typeof result === "object" &&
      result !== null &&
      "ok" in result &&
      result.ok === true;
    if (!saved) {
      console.error(`Sign-up failed: the sheet did not confirm (HTTP ${response.status})`);
      return sendError;
    }
  } catch (error) {
    console.error(
      `Sign-up failed: could not reach the sheet (${error instanceof Error ? error.name : "unknown"})`,
    );
    return sendError;
  }

  // The sign-up is already saved, so the visitor doesn't wait for the email.
  after(() => sendThankYouEmail(email));

  return {
    status: "success",
    message: "Thanks! Your sign-up reached the SavingSooner team.",
  };
}
