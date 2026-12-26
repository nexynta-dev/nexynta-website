# Nexynta.com

A dependency-free static site for Nexynta, a digital growth partner for small businesses in the US, UK and Europe.

## Run locally

This is a dependency-free static site. Open `index.html` directly, or serve the folder with any static server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Configuration

Public integration settings live in `script.js`. Configure a secure form provider endpoint and the approved booking URL before production launch. Do not put API keys or credentials in frontend files.

See `plan.md` and `IMPLEMENTATION_REPORT.md` for implementation status and outstanding launch work.
