# Lawyer portfolio landing page — [lawyer.risewithtech.com](https://lawyer.risewithtech.com)

Portfolio website offer for lawyers and law firms in India. Built by Rise with Tech.

This folder lives at the **repo root** (not inside `landing pages/`), because `landing pages/` is published as the doctor site (`doctor.risewithtech.com`).

## Deploy on Netlify (separate site)

1. Create a **new Netlify site** (or drag-and-drop this folder at [app.netlify.com/drop](https://app.netlify.com/drop)).
2. **Base directory:** `lawyer` (if deploying from the monorepo) — or publish `.` when deploying only this folder.
3. **Custom domain:** `lawyer.risewithtech.com` → DNS `CNAME lawyer` → your Netlify URL.
4. Enable **HTTPS**.

Keep **doctor.risewithtech.com**, **ar.risewithtech.com**, and this site as **separate Netlify sites**.

## Local preview

```bash
cd lawyer
python3 -m http.server 8082
```

Open http://localhost:8082/
