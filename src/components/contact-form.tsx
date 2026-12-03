"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import {
  ENQUIRY_API,
  WHATSAPP,
  enquiryPayload,
  sendEnquiry,
  validateEnquiry,
} from "@/lib/enquiry";
import type { EnquiryField, EnquiryResult, FieldErrors } from "@/lib/enquiry";
import { trackEvent } from "@/lib/analytics";

const countries = [
  ["GH", "Ghana (+233)"],
  ["NG", "Nigeria (+234)"],
  ["GB", "United Kingdom (+44)"],
  ["US", "United States (+1)"],
  ["CA", "Canada (+1)"],
  ["DE", "Germany (+49)"],
  ["NL", "Netherlands (+31)"],
  ["FR", "France (+33)"],
  ["IT", "Italy (+39)"],
  ["AE", "United Arab Emirates (+971)"],
  ["ZA", "South Africa (+27)"],
  ["KE", "Kenya (+254)"],
  ["CN", "China (+86)"],
  ["IN", "India (+91)"],
] as const;

function Field({
  name,
  error,
  label,
  children,
}: {
  name: EnquiryField;
  error?: string;
  label?: string;
  children: ReactNode;
}) {
  return (
    <div className={`field${error ? " has-error" : ""}`}>
      {label && <label htmlFor={`f-${name}`}>{label}</label>}
      {children}
      <p className="field-error" id={`error-${name}`} data-error-for={name}>
        {error}
      </p>
    </div>
  );
}

export function ContactForm() {
  const form = useRef<HTMLFormElement>(null);
  const thanks = useRef<HTMLDivElement>(null);
  const sending = useRef(false);
  const [ready, setReady] = useState(false);
  const [pending, setPending] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [result, setResult] = useState<EnquiryResult | null>(null);

  useEffect(() => {
    setReady(true);
  }, []);

  useEffect(() => {
    if (result?.kind === "success") thanks.current?.focus();
    if (result?.kind === "validation") {
      const name = Object.keys(result.errors)[0];
      form.current?.querySelector<HTMLElement>(`[name="${name}"]`)?.focus();
    }
  }, [result]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    const element = event.currentTarget;
    const payload = enquiryPayload(new FormData(element), window.location.href);
    const clientErrors = validateEnquiry(payload);
    setErrors(clientErrors);
    if (Object.keys(clientErrors).length) {
      setResult({ kind: "validation", errors: clientErrors });
      return;
    }
    sending.current = true;
    setPending(true);
    setResult(null);
    try {
      const response = await sendEnquiry(payload);
      setResult(response);
      if (response.kind === "success") {
        element.reset();
        setErrors({});
        trackEvent("enquiry_sent", {
          plan: payload.plan,
          page: payload.sourcePage,
        });
      } else if (response.kind === "validation") {
        setErrors(response.errors);
        trackEvent("enquiry_error", { status: 400 });
      } else trackEvent("enquiry_error", { status: response.status || 500 });
    } finally {
      sending.current = false;
      setPending(false);
    }
  }

  const attrs = (name: EnquiryField) => ({
    id: `f-${name}`,
    name,
    "aria-describedby": `error-${name}`,
    "aria-invalid": errors[name] ? true : undefined,
  });

  return (
    <form
      ref={form}
      className="contact-form"
      noValidate
      method="POST"
      action={ENQUIRY_API}
      onSubmit={submit}
      onInput={(event) => {
        const input = event.target;
        if (
          input instanceof HTMLInputElement ||
          input instanceof HTMLSelectElement ||
          input instanceof HTMLTextAreaElement
        ) {
          const name = input.name;
          setErrors((previous) => ({ ...previous, [name]: undefined }));
        }
      }}
      aria-busy={pending}
    >
      <Field name="name" label="Name" error={errors.name}>
        <input
          {...attrs("name")}
          type="text"
          autoComplete="name"
          minLength={2}
          maxLength={100}
          placeholder="Your full name"
          required
        />
      </Field>
      <div className="field-row">
        <Field
          name="country"
          label="Country you live in"
          error={errors.country}
        >
          <select {...attrs("country")} defaultValue="GH">
            {countries.map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </Field>
        <Field name="phone" label="Phone / WhatsApp" error={errors.phone}>
          <input
            {...attrs("phone")}
            type="tel"
            placeholder="+233 20 966 9000"
            autoComplete="tel"
            required
          />
        </Field>
      </div>
      <div className="field-row">
        <Field name="plan" label="Project type" error={errors.plan}>
          <select {...attrs("plan")} defaultValue="residential" required>
            <option value="residential">
              Residential (private home or villa)
            </option>
            <option value="commercial-institutional">
              Commercial or institutional (school, apartments, hospitality)
            </option>
            <option value="developments">Developments (gated community)</option>
            <option value="not-sure">Not sure yet</option>
          </select>
        </Field>
        <Field
          name="location"
          label="Where will you build"
          error={errors.location}
        >
          <input
            {...attrs("location")}
            type="text"
            maxLength={120}
            placeholder="Town, region, or country"
          />
        </Field>
      </div>
      <Field
        name="message"
        label="Tell us about your project"
        error={errors.message}
      >
        <textarea
          {...attrs("message")}
          rows={4}
          placeholder="Tell us about your land, your timeline, or any questions..."
        />
      </Field>
      <Field name="consent" error={errors.consent}>
        <label className="consent" htmlFor="f-consent">
          <input {...attrs("consent")} type="checkbox" value="yes" required />
          <span>
            I agree that IRES may contact me about my enquiry. Read our{" "}
            <a href="/privacy.html">privacy policy</a>.
          </span>
        </label>
      </Field>
      <div className="hp-field" aria-hidden="true">
        <label htmlFor="f-website">Website</label>
        <input
          id="f-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
      <button
        className="btn btn-primary btn-block"
        type="submit"
        disabled={pending || !ready}
        data-analytics="start_build_click"
        data-location="start-section"
      >
        {pending ? "Sending your note…" : "Let’s build your home"}
      </button>
      <noscript>
        <button className="btn btn-primary btn-block" type="submit">
          Send enquiry
        </button>
      </noscript>
      <div
        className={`form-status${result && result.kind !== "success" ? " is-error" : ""}`}
        role="status"
        aria-live="polite"
      >
        {pending && "Sending your note…"}
        {result?.kind === "validation" &&
          "Please check the highlighted fields."}
        {result?.kind === "failure" && (
          <>
            <p>{result.message}</p>
            <a
              className="form-status-whatsapp"
              href={WHATSAPP}
              target="_blank"
              rel="noopener"
            >
              Chat on WhatsApp
            </a>
          </>
        )}
        {result?.kind === "success" && (
          <div className="thank-you-box" tabIndex={-1} ref={thanks}>
            <p>
              <strong>Thanks, {result.name}.</strong> We have your note and will
              be in touch within one business day.
            </p>
            <p>
              You can also reach us on WhatsApp:{" "}
              <a href={WHATSAPP} target="_blank" rel="noopener">
                +233 20 966 9000
              </a>
            </p>
          </div>
        )}
      </div>
    </form>
  );
}
