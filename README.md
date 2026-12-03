# IRES website

Static HTML, CSS and JavaScript rebuilt from the supplied IRES redesign. The existing AWS hosting and enquiry API are retained.

## Preview

```powershell
python -m http.server 4317 --bind 127.0.0.1
```

Open http://127.0.0.1:4317. No dependency installation is required.

## Edit and rebuild

Edit `_build.py` for shared navigation, page content and metadata, then run:

```powershell
python _build.py
```

The generator rewrites the home, six main pages, legal pages, Financing redirect, 404 and thank-you pages. `_orig/` contains HTML inputs for metadata, legal copy and the form. It is source material and is excluded from deployment. Edit `styles.css` for appearance, `script.js` for motion and navigation, and `enquiry.js` for the enquiry API, analytics and campaign attribution.

The enquiry form uses the existing JSON API, consent version, honeypot and error/fallback behavior. It is connected; a real submission sends an enquiry to IRES. Development tests mock the API and do not create leads.

`financing.html` replaces `ways-to-own.html`. Legacy homepage bookmarks and the old finance page preserve campaign parameters when JavaScript is enabled.

## Checks

```powershell
node tools/test-suite.js
node tools/guardrail-check.js
node tools/test-enquiry-validation.js
node tools/test-enquiry-form.mjs
```

Photography is illustrative reference photography, not a claim that the buildings shown are IRES projects. Motion libraries are self-hosted in `assets/vendor/`; fonts load from Google Fonts. Reduced motion and unavailable animation libraries use static content.

## Deployment

The existing GitHub Actions workflow deploys to AWS on pushes to `main` or manual dispatch. Rebuild and run checks before publishing. Source inputs, development tools, infrastructure and environment files are excluded from the website upload. This rebuild does not deploy or change AWS resources.
