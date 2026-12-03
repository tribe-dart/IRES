import fs from "node:fs";
import path from "node:path";

const root = path.resolve("out");
let redirects = 0;
for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
  if (!entry.isDirectory() || entry.name.startsWith("_")) continue;
  if (!fs.existsSync(path.join(root, entry.name, "index.html"))) continue;
  if (entry.name === "404") {
    // S3 needs a real error document, rather than a redirect to another URL.
    fs.copyFileSync(
      path.join(root, "404/index.html"),
      path.join(root, "404.html"),
    );
    continue;
  }
  const destination =
    entry.name === "ways-to-own"
      ? "/financing/"
      : entry.name === "account"
        ? "/"
        : `/${entry.name}/`;
  const scriptDestination = JSON.stringify(destination).replaceAll(
    "<",
    "\\u003c",
  );
  const html = `<!doctype html>
<html lang="en-GH"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Page moved | IRES</title><link rel="canonical" href="https://iresglobal.com${destination}">
<script>window.location.replace(${scriptDestination} + window.location.search + window.location.hash)</script>
<noscript><meta http-equiv="refresh" content="0;url=${destination}"></noscript>
</head><body><p>This page has moved. <a href="${destination}">Continue to IRES</a>.</p></body></html>
`;
  fs.writeFileSync(path.join(root, `${entry.name}.html`), html);
  redirects++;
}
console.log(`Prepared ${redirects} legacy .html redirects to clean URLs.`);
