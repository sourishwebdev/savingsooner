"use client";

import {
  type FormEvent,
  startTransition,
  useActionState,
  useEffect,
  useRef,
} from "react";
import { submitSignup } from "@/app/actions";
import { lightCtaClass } from "@/components/cta";
import { Reveal } from "@/components/reveal";
import {
  fieldLimits,
  gradeOptions,
  trapField,
  type SignupState,
} from "@/lib/signup";

const fieldClass =
  "rounded-inputs border border-ash bg-cloud-white px-16 py-16 text-body text-deep-iris transition-[border-color] duration-150 hover:border-iris-pulse focus-visible:border-iris-pulse focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-mint-vital";

const initialState: SignupState = { status: "idle", message: "" };

async function sendSignup(
  _previous: SignupState,
  formData: FormData,
): Promise<SignupState> {
  try {
    return await submitSignup(formData);
  } catch {
    return {
      status: "error",
      message:
        "We couldn't reach the site. Check your connection and try again.",
    };
  }
}

export function SchoolCta() {
  const [state, formAction, pending] = useActionState(sendSignup, initialState);
  const successRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (state.status === "success") successRef.current?.focus();
  }, [state]);

  // React clears a form after its action runs. Sending it by hand keeps what
  // the visitor typed, so they can fix an error and try again.
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (pending) return;
    const formData = new FormData(event.currentTarget);
    startTransition(() => formAction(formData));
  };

  return (
    <section
      id="signup"
      aria-labelledby="signup-heading"
      className="bg-pearl px-24 py-section text-deep-iris"
    >
      <Reveal>
        <div className="mx-auto max-w-[40rem] text-center">
          <h2
            id="signup-heading"
            className="text-heading text-deep-iris md:text-heading-xl"
          >
            Join the summer bootcamp
          </h2>
          <p className="mt-24 text-body text-deep-iris">
            For students and parents looking to sign up — or anyone with
            questions about what we teach.
          </p>

          {state.status === "success" ? (
            <p
              ref={successRef}
              tabIndex={-1}
              role="status"
              className="mt-48 text-subheading text-deep-iris outline-none"
            >
              {state.message}
            </p>
          ) : (
            <form
              className="mt-48 text-left"
              action={formAction}
              onSubmit={onSubmit}
            >
              <div className="flex flex-col gap-24">
                <label className="flex flex-col gap-8">
                  <span className="text-body-sm text-deep-iris">Your school</span>
                  <input
                    name="school"
                    type="text"
                    required
                    maxLength={fieldLimits.school}
                    autoComplete="organization"
                    className={fieldClass}
                  />
                </label>
                <label className="flex flex-col gap-8">
                  <span className="text-body-sm text-deep-iris">Rising grade</span>
                  <span className="text-caption text-fog">
                    The grade you&apos;ll start this fall
                  </span>
                  <select
                    name="grade"
                    required
                    defaultValue=""
                    className={`${fieldClass} cursor-pointer`}
                  >
                    <option value="" disabled>
                      Select grade
                    </option>
                    {gradeOptions.map((grade) => (
                      <option key={grade} value={grade}>
                        {grade}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="flex flex-col gap-8">
                  <span className="text-body-sm text-deep-iris">Email</span>
                  <input
                    name="email"
                    type="email"
                    required
                    maxLength={fieldLimits.email}
                    autoComplete="email"
                    className={fieldClass}
                  />
                </label>
                <label className="flex flex-col gap-8">
                  <span className="text-body-sm text-deep-iris">
                    Message (optional)
                  </span>
                  <textarea
                    name="message"
                    rows={4}
                    maxLength={fieldLimits.message}
                    className={`${fieldClass} resize-y`}
                  />
                </label>
                <input
                  name={trapField}
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />
              </div>

              <div className="mt-32 flex flex-col items-center gap-16">
                <button
                  type="submit"
                  disabled={pending}
                  className={lightCtaClass}
                >
                  {pending ? "Sending…" : "Get in touch"}
                </button>
                <p
                  role="alert"
                  className="text-center text-body-sm text-deep-iris"
                >
                  {state.status === "error" && !pending ? state.message : null}
                </p>
              </div>
            </form>
          )}
        </div>
      </Reveal>
    </section>
  );
}
