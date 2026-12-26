# iSmartUtilityKit v3.2

An all-in-one, privacy-first, **100% offline browser utility suite** featuring **105 working client-side tools across 12 categories** — zero backend servers, zero file uploads, zero tracking, and zero runtime CDN dependencies.

## Highlights

- **PDF Security & Studio (13 tools):**
  - **Protect PDF (`pdf-protect`)** — pure-JS ISO 32000-1 Standard Security (`RC4-128`, `/V 2 /R 3`) with separate User & Owner passwords and print/copy/form/modify permissions.
  - **Unlock PDF (`pdf-unlock`)** — lossless structural RC4 decrypt (vector text & layout preserved) using the authorized password, plus high-DPI `pdf.js` render-rebuild fallback for AES-128/256 PDFs.
  - PDF Studio & Editor, Merge, Split, Compress, Page Numbers & Headers, Form Filler, PDF → JPG/PNG, Images → PDF, Viewer & Text Extractor, Watermark & Rotate, Quick Sign.
- **Word & Notespad Studio (`Text`, 10 tools):**
  - **Word / Document Studio (`word-processor`)** — ribbon toolbar, tables, live Outline, headers/footers, watermark, drafts, HTML sanitizer, Print/PDF, RTF/MD/HTML/TXT, and **real OOXML `.docx` import & export** via vendored `JSZip`.
  - **Notespad Studio (`notes-pad`)** — multi-note sidebar, tags, pin, Checklist mode, Find & Replace, `F5` timestamp stamp, Focus mode, JSON backup/import, and `.pdf`/`.md`/`.html`/`.txt` export.
  - Markdown Editor, Visual Mind Map Canvas, Outline → Mind Map, Markdown Slide Deck, Readability Checker, LaTeX Math Preview, Text Analyzer, Text Cleaner.
- **Separate Visual Workspaces (`Design`, `Business`, `Text`):**
  - **Whiteboard Studio** (`whiteboard-studio`), **Visio & Flowchart Studio** (`visio-studio`, 19 stencils + smart elbow connectors), **Retro & Sticky Board** (`sticky-board`), **Org Chart Builder** (`org-chart-studio`), **Visual Mind Map Canvas** (`visual-mindmap`).
  - All 5 share `window.ISK_BOARD` with inline rename, **Save (`Ctrl+S`)**, **Auto-Drafts & Versions**, **Export** (`PNG 1×/2×/Transparent`, `JPG`, full-vector `SVG`, `PDF`, `Copy PNG`, `JSON`), **Import** (Open/Merge JSON, Image/SVG, drag & drop), Lock, Center, Tidy Grid, Focus Fullscreen, and `● Record` handoff into Screen/Mic/Cam Recorder.
- **Developer Tools (`15 tools`):**
  - **HTTP / REST / SOAP Request Studio (`api-tester`)** — Postman / Hoppscotch / SoapUI-inspired client with Collections, Environments (`{{var}}`), History, SOAP 1.1 & 1.2, offline WSDL Parser, safe assertions (no `eval`), Local Mock/Echo Engine, honest Live `fetch()` CORS handling, and `cURL` / `fetch()` / `Axios` / Python `requests` export.
  - Regex Tester, Diff Checker, Code → Flowchart/Sequence, JSON → TS/Zod/Schema/Go, IPv4 CIDR Calc, SQL Formatter, YAML ⇄ JSON, Cron Builder, cURL Converter, Markdown Table Builder, CSS Flexbox/Grid Playground, UUID/ULID/Nano ID, JWT Decoder, Encoders/HMAC.
- **Plus:** Images (11), Data (6), Files (4), Utilities incl. Styled/UPI/Batch QR & Barcodes (8), Business incl. GST Invoices/Quotes/Receipts/CRM Hub/Kanban/Gantt/ATS Resume PDF (15), Social (5), Security incl. AES-256-GCM & TOTP (4), and Media incl. Whiteboard+Audio Recorder & GIF maker (5).

## Run Locally

1. **Zero-setup offline desktop file:** open [`ismartutilitykit-v3-full.html`](ismartutilitykit-v3-full.html) directly in Chrome, Edge, or Firefox (includes inline `pdf.js` + worker).
2. **Modular development:** serve this folder with any static server:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080/`.

## Bundled Offline Libraries (`vendor/`)

- `pdf-lib.min.js`
- `pdf.min.js` & `pdf.worker.min.js`
- `jszip.min.js`
- `qrcode.js`
- `gifenc.browser.js`

## Privacy & Intentional Limits

All processing happens locally in browser memory and `localStorage` (exportable/restorable via **Settings → Export Backup JSON**). No proxy server is included, so live API `fetch()` calls depend on target CORS headers (use Local Mock / Echo or generated `cURL` snippets otherwise). Unlock PDF requires the valid password and does not crack unknown passwords. Screen capture (`getDisplayMedia`) requires a top-level desktop browser tab over `https://` or `localhost`.
