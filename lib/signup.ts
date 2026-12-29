export const gradeOptions = [
  "9th grade",
  "10th grade",
  "11th grade",
  "12th grade",
] as const;

/** Longest value accepted per field, checked in the browser and on the server. */
export const fieldLimits = {
  school: 200,
  email: 254,
  message: 2000,
} as const;

/** Hidden field that people never see. Only bots fill it in. */
export const trapField = "signup_ref";

export type SignupState = {
  status: "idle" | "success" | "error";
  message: string;
};
