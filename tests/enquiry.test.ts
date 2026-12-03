import assert from "node:assert/strict";
import { test } from "node:test";
import {
  ENQUIRY_API,
  enquiryPayload,
  sendEnquiry,
} from "../src/lib/enquiry.ts";

function payload() {
  const data = new FormData();
  for (const [key, value] of Object.entries({
    name: "Test visitor",
    country: "GH",
    phone: "0209669000",
    plan: "residential",
    location: "Accra",
    message: "Test enquiry",
    consent: "yes",
    website: "",
  }))
    data.set(key, value);
  return enquiryPayload(
    data,
    "https://iresglobal.com/contact.html?utm_source=test&utm_medium=email&utm_campaign=homes",
  );
}

test("the form retains the original endpoint and complete JSON request contract", async () => {
  let calls = 0;
  const result = await sendEnquiry(payload(), async (url, options) => {
    calls++;
    assert.equal(
      url,
      "https://2s128tbbya.execute-api.eu-west-1.amazonaws.com/enquiries",
    );
    assert.equal(url, ENQUIRY_API);
    assert.equal(options?.method, "POST");
    assert.deepEqual(options?.headers, { "content-type": "application/json" });
    assert.deepEqual(JSON.parse(String(options?.body)), {
      name: "Test visitor",
      country: "GH",
      phone: "0209669000",
      plan: "residential",
      location: "Accra",
      message: "Test enquiry",
      consent: true,
      consentVersion: "2026-11-v1",
      website: "",
      sourcePage: "/contact.html",
      utm: { utm_source: "test", utm_medium: "email", utm_campaign: "homes" },
    });
    return Response.json({ id: "mock-enquiry" }, { status: 201 });
  });
  assert.equal(calls, 1);
  assert.deepEqual(result, { kind: "success", name: "Test visitor" });
});

test("invalid input never reaches the backend", async () => {
  let called = false;
  const result = await sendEnquiry(
    { ...payload(), name: "", phone: "12", plan: "", consent: false },
    async () => {
      called = true;
      return Response.json({});
    },
  );
  assert.equal(called, false);
  assert.equal(result.kind, "validation");
  if (result.kind === "validation")
    assert.deepEqual(Object.keys(result.errors), [
      "name",
      "phone",
      "plan",
      "consent",
    ]);
});

test("400 errors remain attached to known form fields", async () => {
  const result = await sendEnquiry(payload(), async () =>
    Response.json(
      {
        errors: [
          { field: "phone", message: "Invalid phone" },
          { field: "<script>", message: "Ignore unknown field" },
        ],
      },
      { status: 400 },
    ),
  );
  assert.deepEqual(result, {
    kind: "validation",
    errors: { phone: "Invalid phone" },
  });
});

for (const status of [429, 500]) {
  test(`${status} returns an actionable fallback and preserves the payload`, async () => {
    const input = payload();
    const before = structuredClone(input);
    const result = await sendEnquiry(input, async () =>
      Response.json({ message: "Try again later" }, { status }),
    );
    assert.equal(result.kind, "failure");
    if (result.kind === "failure") {
      assert.equal(result.status, status);
      assert(result.message);
    }
    assert.deepEqual(input, before);
  });
}

test("network failure returns a recoverable result", async () => {
  const result = await sendEnquiry(payload(), async () => {
    throw new Error("Offline");
  });
  assert.equal(result.kind, "failure");
  if (result.kind === "failure") {
    assert.equal(result.status, 0);
    assert.match(result.message, /WhatsApp/);
  }
});
