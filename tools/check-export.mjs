import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve("out");
const pages = [
  "index",
  "why-ires",
  "how-we-create-value",
  "what-we-build",
  "financing",
  "about",
  "contact",
  "privacy",
  "cookie-policy",
  "thank-you",
  "404",
  "ways-to-own",
  "account",
  "confirm",
];
let links = 0;
for (const page of pages) {
  const file = `${page}.html`;
  const html = fs.readFileSync(path.join(root, file), "utf8");
  assert.equal(
    (html.match(/<h1\b/g) || []).length,
    1,
    `${file} must have one H1`,
  );
  assert(html.includes("/_next/"), `${file} must be a Next.js build`);
  for (const phrase of [
    "solar-powered pump",
    "terms vary",
    "54, 5th Circular Road",
    "Cantonments, Accra",
  ])
    assert(
      !html.toLowerCase().includes(phrase.toLowerCase()),
      `${file}: banned phrase`,
    );
  if (!["account", "confirm", "ways-to-own", "404", "thank-you"].includes(page))
    assert(
      html.includes(`https://iresglobal.com/${page === "index" ? "" : file}`),
      `${file}: canonical URL`,
    );
  for (const match of html.matchAll(/(?:href|src|srcSet)="([^"]+)"/g)) {
    const href = match[1].replaceAll("&amp;", "&");
    if (/^(?:https?:|tel:|mailto:|data:)/.test(href)) continue;
    const url = new URL(href, `https://iresglobal.com/${file}`);
    const target = path.join(
      root,
      decodeURIComponent(url.pathname).replace(/^\//, "") || "index.html",
    );
    assert(fs.existsSync(target), `${file}: missing ${href}`);
    if (url.hash && target.endsWith(".html"))
      assert(
        fs
          .readFileSync(target, "utf8")
          .includes(`id="${decodeURIComponent(url.hash.slice(1))}"`),
        `${file}: missing anchor ${href}`,
      );
    links++;
  }
}
const financing = fs.readFileSync(path.join(root, "financing.html"), "utf8");
const options = [
  ...financing.matchAll(
    /<article class="finance-card[^>]*>[\s\S]*?<h3>([^<]+)<\/h3>/g,
  ),
].map((match) => match[1]);
assert.deepEqual(options, [
  "Developer finance",
  "Interest-free payment plans",
  "Milestone billing",
  "Mortgage with banking partners",
]);
const form = fs.readFileSync(path.join(root, "contact.html"), "utf8");
assert(
  /<button(?=[^>]*type="submit")(?=[^>]*\bdisabled)[^>]*>/.test(form),
  "The React submit button must stay disabled until its handler is ready",
);
assert(
  form.includes(
    'action="https://2s128tbbya.execute-api.eu-west-1.amazonaws.com/enquiries"',
  ),
);
for (const field of [
  "name",
  "country",
  "phone",
  "plan",
  "location",
  "message",
  "consent",
  "website",
])
  assert(form.includes(`name="${field}"`), `Missing field ${field}`);
assert(!fs.existsSync(path.join(root, ".env")));
assert(!fs.existsSync(path.join(root, "infra")));
console.log(
  `Verified ${pages.length} Next.js pages, ${links} local links/assets, finance order and enquiry form contract.`,
);
