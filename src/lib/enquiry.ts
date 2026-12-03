export const ENQUIRY_API =
  "https://2s128tbbya.execute-api.eu-west-1.amazonaws.com/enquiries";
export const PRIVACY_VERSION = "2026-11-v1";
export const WHATSAPP =
  "https://wa.me/233209669000?text=Hello%20IRES%2C%20I%20would%20like%20to%20talk%20about%20building%20a%20home.";

export type EnquiryField =
  | "name"
  | "country"
  | "phone"
  | "plan"
  | "location"
  | "message"
  | "consent"
  | "website";
export type FieldErrors = Partial<Record<EnquiryField, string>>;
export interface EnquiryPayload {
  name: string;
  country: string;
  phone: string;
  plan: string;
  location: string;
  message: string;
  consent: boolean;
  consentVersion: string;
  website: string;
  sourcePage: string;
  utm: { utm_source: string; utm_medium: string; utm_campaign: string };
}
export type EnquiryResult =
  | { kind: "success"; name: string }
  | { kind: "validation"; errors: FieldErrors }
  | { kind: "failure"; status: number; message: string };

export function enquiryPayload(data: FormData, href: string): EnquiryPayload {
  const url = new URL(href);
  const value = (name: EnquiryField) => String(data.get(name) || "").trim();
  return {
    name: value("name"),
    country: value("country") || "GH",
    phone: value("phone"),
    plan: value("plan"),
    location: value("location"),
    message: value("message"),
    consent: data.get("consent") === "yes" || data.get("consent") === "true",
    consentVersion: PRIVACY_VERSION,
    website: value("website"),
    sourcePage: url.pathname || "/",
    utm: {
      utm_source: url.searchParams.get("utm_source") || "",
      utm_medium: url.searchParams.get("utm_medium") || "",
      utm_campaign: url.searchParams.get("utm_campaign") || "",
    },
  };
}

export function validateEnquiry(payload: EnquiryPayload): FieldErrors {
  const errors: FieldErrors = {};
  if (payload.name.length < 2 || payload.name.length > 100)
    errors.name = "Name is required (2 to 100 characters).";
  if (payload.phone.replace(/\D/g, "").length < 7)
    errors.phone = "Please enter a valid phone number.";
  if (!payload.plan) errors.plan = "Please select an enquiry type.";
  if (!payload.consent)
    errors.consent =
      "Please agree that IRES may contact you about your enquiry.";
  return errors;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}
const fields: readonly string[] = [
  "name",
  "country",
  "phone",
  "plan",
  "location",
  "message",
  "consent",
  "website",
];
function isField(field: string): field is EnquiryField {
  return fields.includes(field);
}

export async function sendEnquiry(
  payload: EnquiryPayload,
  fetcher: typeof fetch = fetch,
): Promise<EnquiryResult> {
  const errors = validateEnquiry(payload);
  if (Object.keys(errors).length) return { kind: "validation", errors };
  try {
    const response = await fetcher(ENQUIRY_API, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    });
    const raw: unknown = await response.json().catch(() => ({}));
    const result = isRecord(raw) ? raw : {};
    if (
      response.status === 201 ||
      (response.ok && typeof result.id === "string" && result.id)
    )
      return { kind: "success", name: payload.name };
    if (response.status === 400 && Array.isArray(result.errors)) {
      const fields: FieldErrors = {};
      for (const error of result.errors) {
        if (
          isRecord(error) &&
          typeof error.field === "string" &&
          isField(error.field) &&
          typeof error.message === "string"
        )
          fields[error.field] = error.message;
      }
      if (Object.keys(fields).length)
        return { kind: "validation", errors: fields };
    }
    return {
      kind: "failure",
      status: response.status,
      message:
        response.status === 429
          ? typeof result.message === "string"
            ? result.message
            : "Too many attempts, please try again later or message us on WhatsApp."
          : "We could not save that note. Please WhatsApp us directly at +233 20 966 9000.",
    };
  } catch {
    return {
      kind: "failure",
      status: 0,
      message:
        "Network error. We could not save your note right now. Please message us on WhatsApp.",
    };
  }
}
