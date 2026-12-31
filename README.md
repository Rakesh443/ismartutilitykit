# iSmartUtilityKit v4.0

An all-in-one, privacy-first, **100% offline browser utility suite** featuring **160 working client-side tools across 12 categories** — including **8 desktop-class All-in-One Pro Studio Workbenches**, the visual **HTML Page Builder (44 blocks, 12 templates)**, and **HTML File Editor & Visual Studio**. Zero backend servers, zero file uploads, zero tracking, and zero runtime CDN dependencies.

## 8 All-in-One Pro Studio Workbenches (v4.0)

- **Photo & Image Studio Pro (`studio-photo.js`):** Photoshop-style multi-layer editor with 16 blend modes, 5-point Catmull-Rom Tone Curve LUT, live RGB histogram, 12-tool rail (Move, Crop, Brush, Eraser, Bucket, Magic Wand, Text, Rect, Oval, Arrow, Privacy Pixelate, Eyedropper), Exposure/Highlights/Shadows/Warmth/Tint/Hue/Vibrance/Sharpness/Blur/Grain/Vignette/Fade/Duotone/Sketch/Pixel/Posterize, Device Mockups, White BG removal, Watermark, Before/After Split Compare, `.iskimg` Save/Load, and export to `PNG / JPG / WebP / ICO / PDF / ZIP-of-layers`.
- **PDF Master Workbench (`studio-pdf-hub.js`):** Load **one PDF once** and switch across Stamp/Watermark/Numbers, Rotate/Reverse/Range Extract, Metadata/Link Scrub, Text/PNG ZIP Export, plus 1-click handoffs into **PDF Editor Studio** and **Protect PDF**.
- **Data & Spreadsheet Studio Pro (`studio-data.js`):** Excel/SQLite-style editable grid (CSV/TSV/JSON/NDJSON auto-detect), Sort/Filter/Dedupe/Trim/Transpose/Undo, Pivot + heatmap, 5 SVG chart types, Column Profile, Mask/Left Join & 10-format converter (`CSV/TSV/JSON/NDJSON/YAML/SQL/MD/HTML/XML/TypeScript`).
- **Developer Workbench Pro (`studio-dev.js`):** Multi-step Transform Pipeline, live Regex Lab, JWT + HS256 Verify, Hash/HMAC Studio, Encoding Matrix & UUID/ULID/Cron tools.
- **Audio Studio Pro (`studio-audio.js`):** Audacity-style DAW with waveform drag-select Trim/Cut/Copy/Paste/Silence/Fade/Normalize/DC/Reverse, 5-band Graphic EQ, Echo, Procedural Reverb, Noise Gate, live spectrogram, Peak/RMS/Clip meters, Video→Audio import & 16/24-bit/Mono 16kHz WAV export.
- **Video & GIF Studio Pro (`studio-media.js`):** Timeline trim, live canvas filters, PNG/JPG/WebP capture, Storyboard Contact Sheet, Batch Frames → ZIP, Animated GIF89a (boomerang/FPS) & audio WAV extract.
- **Design & CSS Studio Pro (`studio-design.js`):** Live UI component stage, WCAG AA/AAA, 50–900 Tailwind scale, Elevated/Glass/Neu/Brutalism surfaces, Radius/Blur/Shadow/Type Ratio & `:root` CSS / Tailwind JSON export.
- **Security & File Lab Pro (`studio-security.js`):** AES-256-GCM Vault (PBKDF2 120k), ECDSA P-256 Key Pair + Sign/Verify, SHA Checksum Verifier, CSPRNG Passwords, PII Redactor & Magic-Byte File Inspector.

## Category Highlights (All 160 Tools)

- **PDF Studio & Security (23 tools):**
  - **PDF Studio & Editor (`pdf-editor`)** — desktop-class dual-layer `pdf.js` + `pdf-lib` workbench: thumbnails with edit badges & drag-reorder, multi-PDF append, Blank A4, visual *Edit Existing Text*, true 2× DPI rasterized Redaction, shapes/arrows/highlight/underline/strike/whiteout/pen/marker/eraser/comment/link/image/signature modal, CropBox trim, Header/Footer/Page Numbers/Watermark/Border, metadata scrub, Search (`Ctrl+F`), Undo/Redo, range & Split ZIP export, and `Export & Protect →` handoff.
  - **Pro PDF Pack (`pdf-pro.js`):** Compare PDFs (pixel-diff overlay/side-by-side/blend), Booklet & N-up Imposition, Merge Front & Back Scans, Metadata/Bookmarks/Attachments Editor, PDF Link Auditor, PDF Page Resize, PDF Table Extractor → CSV, HTML/Markdown/CSV/Text → PDF, Signature Extractor.
  - **Protect & Unlock (`pdf-security.js`):** pure-JS ISO 32000-1 `RC4-128` encrypt & lossless decrypt + `pdf.js` AES-128/256 fallback, plus Merge, Split, Compress, Page Numbers, Form Filler, PDF → JPG/PNG, Images → PDF, Text Extractor, Watermark & Quick Sign.
- **Images (18 tools):** Device & Browser Mockup, Stitch Screenshots, Split Image into Grid/Tiles (ZIP), Document Deskew & Scan Boost, White Background Remover, Photo Filters & Privacy Redact — plus Compressor, Photo Editor, Screenshot Studio, Watermark, Collage, Palette, Resizer, Cropper, BG Remover, EXIF Stripper, SVG→PNG.
- **Data (14 tools):** CSV Pivot Table (with heatmap), CSV Table Join, Table Transposer, Column Anonymizer, Descriptive Statistics (SVG box-plot/histogram), Random Sample Picker, GeoJSON Map Preview — plus JSON Studio, JSONPath, XML⇄JSON, CSV Studio, Analyzer & Mock Data.
- **Developer (22 tools):** HTML/CSS/JS Minifier & Beautifier, HTTPie Generator, Semver Parser & Range Tester, Text ↔ Binary/Hex/Octal/ASCII, UTM Cleaner, JSON Structural/Webhook Diff — plus REST/SOAP API Studio, Regex, Diff, Flowchart/Sequence, TS/Zod/Go Schema Gen, CIDR, SQL, YAML, Cron, cURL, MD Table, Flexbox/Grid, UUID/ULID, JWT & Encoders.
- **Text (14) & Files (6):** Word Studio (`.docx`), Notespad, **EPUB Reader (`JSZip`)**, Word Frequency/Density, Case Converter Suite, Line Tools, **Bulk File Renamer → ZIP**, **Standalone Hex Viewer**, Markdown/Slides/Mind Maps/LaTeX/ZIP/Batch/Duplicate Finder.
- **Design (15):** **HTML Page Builder & Generator (`html-builder.js` — 44 components, 12 templates, Responsive Flow + Freeform X/Y Canvas, saved snippets, SEO/OG meta, auto-dark export, drafts, sandboxed preview, `.html`/`.zip` export)**, **HTML File Editor & Visual Studio (`html-editor.js` — upload `.html`/`.htm`, Split/Visual/Code, sandboxed click-to-edit DOM inspector, live `:root` CSS vars & global hex color swap, 44-component injector, Find/Replace, image swap, SEO/A11y audit, Beautify/Minify & `.html`/`.zip` export)**, Design & CSS Studio Pro, Whiteboard, Visio (19 stencils), Sticky/Retro Board, **SVG Optimizer**, **Glass/Neu/Brutalism CSS**, **Local Font Inspector**, Color/CVD/APCA, Gradients, SVG Waves, Favicons, Box Shadow, Type Scale.
- **Security (6), Business (16), Utilities (9), Social (7), Media (7):** **RSA/ECDSA Key Pair Generator (PEM)**, **File Checksum Verifier (MD5/SHA-1/256/512)**, **ROI/ROAS/CTR/CPM/CPC/Commission/CAGR**, **Age & Date-Diff**, **Thread Splitter**, **Hashtag Formatter**, **Extract Audio from Video (WAV)**, **Audio FX & Spectrogram Studio** — alongside AES-256, TOTP, Invoices/GST/CRM, QR/UPI/Barcodes & Screen/Whiteboard+Audio Recorder.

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
