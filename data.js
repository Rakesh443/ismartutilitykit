/* iSmartUtilityKit — Catalog, 12 categories, 105 working offline tools, icons, FAQs, and full i18n */
window.PK_DATA = (() => {
  'use strict';

  const CATS = [
    { id: 'images', name: 'Images', color: 'var(--blue)', desc: 'Compress, edit, crop, watermark, collage, palette & EXIF', icon: '<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/>' },
    { id: 'pdf', name: 'PDF', color: 'var(--coral)', desc: 'Edit, merge, split, compress, protect, unlock, forms & JPG', icon: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/>' },
    { id: 'data', name: 'Data', color: 'var(--acid)', desc: 'JSON/Path/XML/YAML/CSV studio, profiler, charts & mock', icon: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>' },
    { id: 'developer', name: 'Developer', color: 'var(--lavender)', desc: 'REST/SOAP API, Regex, diff, SQL, YAML, Cron, cURL & hashes', icon: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>' },
    { id: 'text', name: 'Text', color: 'var(--yellow)', desc: 'Word (.docx), Notespad, Markdown, Mind Map, Slides & LaTeX', icon: '<path d="M4 7V4h16v3"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/>' },
    { id: 'design', name: 'Design', color: 'var(--pink)', desc: 'Whiteboard, Visio, Sticky Board, Color/CVD & SVG studio', icon: '<circle cx="13.5" cy="6.5" r="0.8"/><circle cx="17.5" cy="10.5" r="0.8"/><circle cx="8.5" cy="7.5" r="0.8"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c1.1 0 2-.9 2-2v-1c0-.5.2-1 .6-1.4s.9-.6 1.4-.6h2c2.2 0 4-1.8 4-4 0-5.5-4.5-10-10-10z"/>' },
    { id: 'files', name: 'Files', color: 'var(--mint)', desc: 'ZIP creator, batch images, duplicate finder & inspector', icon: '<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>' },
    { id: 'utilities', name: 'Utilities', color: 'var(--orange)', desc: 'QR, barcodes, units, timezones, Pomodoro, SIP & calc', icon: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>' },
    { id: 'business', name: 'Business', color: 'var(--tan)', desc: 'Invoices, quotes, POs, notes, payslips, GST, EMI & CRM', icon: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>' },
    { id: 'social', name: 'Social', color: 'var(--rose)', desc: 'Post graphics, OG link preview, PFP maker & counters', icon: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.6" y1="13.5" x2="15.4" y2="17.5"/><line x1="15.4" y1="6.5" x2="8.6" y2="10.5"/>' },
    { id: 'security', name: 'Security', color: 'var(--cyan)', desc: 'AES-256 encryptor, TOTP 2FA, passwords & redactor', icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>' },
    { id: 'media', name: 'Media', color: 'var(--magenta)', desc: 'Audio trim/inspect, screen/mic recorder, frames & GIF', icon: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>' }
  ];

  const TOOLS = [
    // Images (11)
    { id: 'image-compressor', name: 'Image Compressor & Converter', cat: 'images', desc: 'Convert PNG/JPG/WebP/AVIF, tune quality 1–100, cap max size, and compare byte savings.', accepts: ['image'], featured: true },
    { id: 'photo-editor', name: 'Photo Editor', cat: 'images', desc: 'Editorial presets, Before/After split slider, Undo/Redo, brightness, contrast, blur, rotate & flip.', accepts: ['image'], featured: true },
    { id: 'screenshot-studio', name: 'Screenshot Studio', cat: 'images', desc: 'Frame screenshots with gradients, window chrome, shadows, rounded corners & caption annotations.', accepts: ['image'], featured: true },
    { id: 'image-watermark', name: 'Image Watermark & Stamp', cat: 'images', desc: 'Single or tiled diagonal text/logo watermark with opacity, angle, placement & batch ZIP export.', accepts: ['image'], featured: true },
    { id: 'image-collage', name: 'Image Collage & Grid Maker', cat: 'images', desc: 'Combine 2–9 photos into clean grid layouts with spacing, radius, backgrounds & captions.', accepts: ['image'] },
    { id: 'palette-extractor', name: 'Image Color Palette Extractor', cat: 'images', desc: 'Extract dominant HEX/RGB/OKLCH colors from any photo and export CSS, Tailwind, or JSON.', accepts: ['image'] },
    { id: 'image-resizer', name: 'Image Resizer', cat: 'images', desc: 'Resize images to exact pixels or percentage with aspect-ratio lock.', accepts: ['image'] },
    { id: 'image-cropper', name: 'Image Cropper', cat: 'images', desc: 'Interactive drag-to-crop box with Free/1:1/4:3/16:9/9:16 ratios, rotate & export.', accepts: ['image'] },
    { id: 'bg-remover', name: 'Solid Background Remover', cat: 'images', desc: 'Click any solid color to key it out with tolerance & feathering to transparent PNG.', accepts: ['image'] },
    { id: 'exif-inspector', name: 'EXIF Inspector & Stripper', cat: 'images', desc: 'Read JPEG EXIF/GPS & PNG metadata locally, then strip metadata bytes losslessly.', accepts: ['image'] },
    { id: 'svg-to-png', name: 'SVG to PNG', cat: 'images', desc: 'Safely rasterize SVG markup (scripts stripped) at 1×, 2×, or 4× scale.', accepts: ['svg'] },

    // PDF (13)
    { id: 'pdf-protect', name: 'Protect PDF (Password)', cat: 'pdf', desc: 'Encrypt PDFs offline with real ISO 32000-1 RC4-128 User/Owner passwords & print/copy permissions.', accepts: ['pdf'], featured: true },
    { id: 'pdf-unlock', name: 'Unlock PDF (Remove Password)', cat: 'pdf', desc: 'Remove PDF passwords using the authorized password — lossless RC4 decrypt or pdf.js AES fallback.', accepts: ['pdf'], featured: true },
    { id: 'pdf-editor', name: 'PDF Studio & Editor', cat: 'pdf', desc: 'Visual pdf.js + pdf-lib workspace: reorder, rotate, duplicate, delete, text, draw & redact.', accepts: ['pdf'], featured: true },
    { id: 'pdf-merge', name: 'Merge PDF', cat: 'pdf', desc: 'Combine PDFs with drag-and-drop thumbnail reorder and per-file page ranges.', accepts: ['pdf'], featured: true },
    { id: 'pdf-split', name: 'Split & Extract PDF', cat: 'pdf', desc: 'Visual thumbnail page picker, extract custom ranges, or burst every page into a ZIP.', accepts: ['pdf'], featured: true },
    { id: 'pdf-compress', name: 'Compress PDF', cat: 'pdf', desc: 'Reduce PDF size via real JPEG page optimization or lossless object-stream rewrite.', accepts: ['pdf'], featured: true },
    { id: 'pdf-page-numbers', name: 'PDF Page Numbers & Header', cat: 'pdf', desc: 'Add Page X of Y, Bates numbering, custom headers/footers, dates & margins via pdf-lib.', accepts: ['pdf'] },
    { id: 'pdf-form-filler', name: 'PDF Form Filler & Overlay', cat: 'pdf', desc: 'Fill existing AcroForm fields or stamp text/checkbox/date overlays and flatten PDF.', accepts: ['pdf'] },
    { id: 'pdf-to-jpg', name: 'PDF to JPG / PNG', cat: 'pdf', desc: 'Rasterize PDF pages locally with pdf.js at 1×–3× scale and download or ZIP all.', accepts: ['pdf'] },
    { id: 'images-to-pdf', name: 'Images to PDF', cat: 'pdf', desc: 'Pack PNG/JPG/WebP images into A4, Letter, or Fit PDF with margins and reordering.', accepts: ['image'] },
    { id: 'pdf-to-text', name: 'PDF Viewer & Text Extractor', cat: 'pdf', desc: 'Zoomable local PDF reader with search highlight plus full per-page text/MD extraction.', accepts: ['pdf'] },
    { id: 'pdf-watermark', name: 'PDF Watermark & Rotate', cat: 'pdf', desc: 'Stamp diagonal text watermarks, rotate pages, and edit PDF metadata.', accepts: ['pdf'] },
    { id: 'pdf-sign', name: 'Quick Sign PDF', cat: 'pdf', desc: 'Draw a signature on canvas and stamp it onto a blank or uploaded PDF.', accepts: ['pdf'] },

    // Data (6)
    { id: 'json-formatter', name: 'JSON Studio & Formatter', cat: 'data', desc: 'Beautify, minify, sort keys, validate, and view Raw / Tree / Table / YAML / CSV.', accepts: ['json'], featured: true },
    { id: 'json-path', name: 'JSON Path & Query Tester', cat: 'data', desc: 'Filter JSON with dot, bracket, [*] and recursive .. expressions with table preview.', accepts: ['json'] },
    { id: 'xml-json', name: 'XML ⇄ JSON & Formatter', cat: 'data', desc: 'Validate, pretty-print, minify, and convert between XML and JSON offline.', accepts: ['text'] },
    { id: 'csv-studio', name: 'CSV Studio', cat: 'data', desc: 'Auto-detect delimiter, sort, dedupe, Bar/Line/Histogram/Pie charts & JSON/TSV export.', accepts: ['csv'], featured: true },
    { id: 'csv-analyzer', name: 'CSV Analyzer & Splitter', cat: 'data', desc: 'Profile column types, missing cells, stats, IQR outliers, and split columns by delimiter.', accepts: ['csv'] },
    { id: 'mock-data', name: 'Mock Data Generator', cat: 'data', desc: 'Generate realistic test datasets (5–200 rows) as JSON or CSV.', accepts: [] },

    // Developer (15)
    { id: 'api-tester', name: 'HTTP / REST / SOAP Client', cat: 'developer', desc: 'Postman & SoapUI style request tester: Collections, Envs, SOAP 1.1/1.2 + WSDL parser, Tests, Code gen & Mock Echo.', accepts: ['text'], featured: true },
    { id: 'regex-tester', name: 'Regex Tester', cat: 'developer', desc: 'Live match highlighting, 6 flag toggles, capture groups, replace & pattern library.', accepts: ['text'], featured: true },
    { id: 'diff-checker', name: 'Diff Checker', cat: 'developer', desc: 'Side-by-side or unified text & semantic JSON diffs with patch export.', accepts: ['text'], featured: true },
    { id: 'mermaid-diagram', name: 'Code to Flowchart & Sequence', cat: 'developer', desc: 'Write flowchart or sequence syntax offline and export crisp SVG/PNG diagrams.', accepts: ['text'], featured: true },
    { id: 'json-schema-gen', name: 'JSON → TS, Zod, Schema & Go', cat: 'developer', desc: 'Convert JSON into TypeScript interfaces, Zod validators, JSON Schema, Go & Python models.', accepts: ['json'] },
    { id: 'network-cidr', name: 'IP Subnet & CIDR Calculator', cat: 'developer', desc: 'IPv4 CIDR network, broadcast, usable host range, wildcard & binary subnet mask.', accepts: [] },
    { id: 'sql-formatter', name: 'SQL Formatter & Minifier', cat: 'developer', desc: 'Format, minify, and highlight SQL queries across standard dialects with safe literal handling.', accepts: ['text'] },
    { id: 'yaml-json', name: 'YAML ⇄ JSON Converter', cat: 'developer', desc: 'Format and validate YAML, convert YAML to JSON or JSON back to clean YAML offline.', accepts: ['text'] },
    { id: 'cron-builder', name: 'Cron Expression Builder', cat: 'developer', desc: 'Visual schedule builder, plain-English meaning & next 10 run timestamps with timezone.', accepts: [] },
    { id: 'http-curl', name: 'HTTP Status & cURL Converter', cat: 'developer', desc: 'Searchable HTTP status/MIME reference + offline cURL to fetch, axios & Python requests.', accepts: ['text'] },
    { id: 'md-table-builder', name: 'Markdown Table & Grid Builder', cat: 'developer', desc: 'Spreadsheet grid editor with CSV/TSV paste exporting Markdown, HTML, CSV & LaTeX.', accepts: ['csv'] },
    { id: 'css-layout-studio', name: 'CSS Flexbox & Grid Playground', cat: 'developer', desc: 'Interactive Flexbox/Grid tracks, gaps & alignment playground with copyable HTML/CSS.', accepts: [] },
    { id: 'id-generator', name: 'UUID, ULID & Nano ID', cat: 'developer', desc: 'Generate batches of UUID v4, time-ordered UUID v7, ULID & custom Nano IDs via CSPRNG.', accepts: [] },
    { id: 'jwt-decoder', name: 'JWT Decoder', cat: 'developer', desc: 'Inspect JWT header, payload, and expiry locally — never sent to a server.', accepts: [] },
    { id: 'encoders', name: 'Base64, URL, Hash & HMAC', cat: 'developer', desc: 'UTF-8 Base64, URL encode, HTML escape, SHA-1/256/384/512 & HMAC-SHA256.', accepts: ['text'] },

    // Text (10)
    { id: 'word-processor', name: 'Word / Document Studio', cat: 'text', desc: 'Rich Word-like editor with ribbon, tables, Outline, headers/footers, drafts & real .docx import/export.', accepts: ['text'], featured: true },
    { id: 'notes-pad', name: 'Notespad Studio', cat: 'text', desc: 'Multi-note offline Notepad with tags, pin, Checklist mode, Find/Replace, F5 stamp, Focus & PDF/MD export.', accepts: ['text'], featured: true },
    { id: 'markdown-editor', name: 'Markdown Editor', cat: 'text', desc: 'Edit/Split/Preview GFM Markdown safely with remote images blocked by default.', accepts: ['md'], featured: true },
    { id: 'visual-mindmap', name: 'Visual Mind Map Canvas', cat: 'text', desc: 'Drag-and-drop mind mapping with curved branches, + Child Node, Save/Drafts, Export PNG/SVG/PDF/JSON & Import.', accepts: [], featured: true },
    { id: 'mindmap-studio', name: 'Outline to Mind Map', cat: 'text', desc: 'Turn indented text outlines into colorful vector SVG/PNG mind maps offline.', accepts: ['text'], featured: true },
    { id: 'markdown-slides', name: 'Markdown Slide Deck', cat: 'text', desc: 'Write presentations split by --- with themes, slide navigation & standalone HTML export.', accepts: ['md'] },
    { id: 'readability-checker', name: 'Readability & Tone Checker', cat: 'text', desc: 'Flesch-Kincaid grade, passive voice, long sentences, adverbs/fillers & keyword density.', accepts: ['text'] },
    { id: 'latex-math', name: 'LaTeX Math & Doc Preview', cat: 'text', desc: 'Lightweight offline LaTeX math/document editor with live preview & Print-to-PDF export.', accepts: ['text'] },
    { id: 'text-extractor', name: 'Text Analyzer & Extractor', cat: 'text', desc: 'Reading/speaking time, stats & extract URLs, emails, #hashtags, @mentions & IPs.', accepts: ['text'] },
    { id: 'text-cleaner', name: 'Text Cleaner & Counter', cat: 'text', desc: 'Change case, deduplicate, sort lines, strip blanks, and live word stats.', accepts: ['text'] },

    // Design (9)
    { id: 'whiteboard-studio', name: 'Whiteboard Studio', cat: 'design', desc: 'Clean freehand whiteboard (Pen, Highlighter, Stickies, Text, Focus Mode) with Save, Drafts, Export & Import.', accepts: [], featured: true },
    { id: 'visio-studio', name: 'Visio & Flowchart Studio', cat: 'design', desc: '19 Visio & cloud architecture stencils, smart elbow connectors, swimlanes, Save/Drafts & full SVG/PDF export.', accepts: [], featured: true },
    { id: 'sticky-board', name: 'Retro & Sticky Board', cat: 'design', desc: 'Miro/FigJam-style pastel sticky notes, stickers, SWOT, Retro, Eisenhower, Empathy & Save/Drafts.', accepts: [], featured: true },
    { id: 'color-tools', name: 'Color Picker, CVD & APCA', cat: 'design', desc: 'HEX/RGB/HSL/OKLCH, harmonies, 50–950 scale, WCAG + APCA Lc & color-blindness simulator.', accepts: [], featured: true },
    { id: 'gradient-generator', name: 'Gradient Generator', cat: 'design', desc: 'Multi-stop linear, radial, and conic CSS gradients with presets & PNG export.', accepts: [], featured: true },
    { id: 'svg-studio', name: 'SVG Wave, Blob & Patterns', cat: 'design', desc: 'Generate layered waves, organic blobs & geometric dot/grid/stripe SVG + CSS data-URI.', accepts: [] },
    { id: 'favicon-builder', name: 'Favicon & App Icon Pack', cat: 'design', desc: 'Image/emoji/letter to 16–512px PNGs, real favicon.ico, apple-touch-icon & manifest ZIP.', accepts: ['image'] },
    { id: 'shadow-generator', name: 'Box Shadow Generator', cat: 'design', desc: 'Interactive CSS box-shadow studio with inset, blur, spread, and copyable CSS.', accepts: [] },
    { id: 'css-type-studio', name: 'Radius, Type Scale & Fonts', cat: 'design', desc: '4-corner border-radius CSS, modular typographic scales & offline editorial font pairings.', accepts: [] },

    // Files (4)
    { id: 'zip-tool', name: 'ZIP Creator & Extractor', cat: 'files', desc: 'Create real ZIP archives or open and extract individual files from any .zip.', accepts: ['zip'], featured: true },
    { id: 'batch-images', name: 'Batch Image Processor', cat: 'files', desc: 'Bulk rename, resize, convert, and compress multiple images into one .zip archive.', accepts: ['image'], featured: true },
    { id: 'duplicate-finder', name: 'Duplicate File Finder', cat: 'files', desc: 'Hash multiple local files via SHA-256 to detect exact duplicates & reclaimable bytes.', accepts: ['any'] },
    { id: 'file-inspector', name: 'File Inspector', cat: 'files', desc: 'Check MIME, size, SHA-256 hash, magic bytes hex dump, and jump to a matching tool.', accepts: ['any'] },

    // Utilities (8)
    { id: 'qr-generator', name: 'QR Code & Batch Studio', cat: 'utilities', desc: 'URL, UPI, Wi-Fi, vCard, ICS, WhatsApp, Geo QR with gradients, borders, logo & batch ZIP.', accepts: [], featured: true },
    { id: 'barcode-generator', name: 'Barcode Generator', cat: 'utilities', desc: 'Pure-JS Code 128, EAN-13, UPC-A, Code 39 & ITF-14 barcodes with PNG/SVG export.', accepts: [], featured: true },
    { id: 'timezone-planner', name: 'Timezone & Meeting Planner', cat: 'utilities', desc: 'Multi-city live clocks, IST/UTC/EST/PST/GMT/JST overlap slider & copyable invite text.', accepts: [] },
    { id: 'pomodoro-timer', name: 'Pomodoro & Multi-Timer', cat: 'utilities', desc: 'Focus/break cycles, Web Audio chime, concurrent countdown board & session log.', accepts: [] },
    { id: 'unit-converter', name: 'Unit Converter', cat: 'utilities', desc: '11 unit categories with swap controls and full live conversion table.', accepts: [] },
    { id: 'calc-timestamp', name: 'Calculator & Timestamp', cat: 'utilities', desc: 'Safe scientific calc (n!, nCr, M+/MR/MC, history) + live Unix epoch ↔ ISO converter.', accepts: [] },
    { id: 'compound-interest', name: 'Compound Interest & SIP', cat: 'utilities', desc: 'Lump-sum & SIP growth planner (INR/USD/EUR) with inflation mode, SVG chart & schedule.', accepts: [] },
    { id: 'aspect-ratio', name: 'Aspect Ratio Calculator', cat: 'utilities', desc: 'Solve dimensions proportionally, reduce ratios via GCD & preview common screen sizes.', accepts: [] },

    // Business (15)
    { id: 'invoice-generator', name: 'Invoice Generator', cat: 'business', desc: 'Branded invoices, custom item fields, client/catalog pick, UPI QR, drafts & multi-page PDF.', accepts: [], featured: true },
    { id: 'quote-generator', name: 'Estimate / Quotation', cat: 'business', desc: 'Branded quotes with validity date, custom columns, UPI QR, PDF & 1-click Convert to Invoice.', accepts: [], featured: true },
    { id: 'receipt-generator', name: 'Receipt Generator', cat: 'business', desc: 'Branded receipts with custom fields, Thermal 80mm mode, UPI QR, drafts & multi-page PDF.', accepts: [], featured: true },
    { id: 'bill-generator', name: 'Simple Bill Generator', cat: 'business', desc: 'Cash memo with custom fields, Thermal 80mm mode, GST, words, UPI QR & multi-page PDF.', accepts: [] },
    { id: 'po-generator', name: 'Purchase Order (PO)', cat: 'business', desc: 'Vendor & ship-to purchase orders with delivery dates, custom columns, drafts & PDF.', accepts: [] },
    { id: 'credit-note-generator', name: 'Credit & Debit Note', cat: 'business', desc: 'Adjust original invoices with return/adjustment reasons, tax reversal & multi-page PDF.', accepts: [] },
    { id: 'expense-packing', name: 'Expense Report & Packing Slip', cat: 'business', desc: 'Branded expense reports & price-free packing slips with custom fields, drafts & PDF.', accepts: [] },
    { id: 'org-chart-studio', name: 'Org Chart Builder', cat: 'business', desc: 'Visual reporting hierarchies with role cards, + Add Report, Save/Drafts & PNG/SVG/PDF/JSON export.', accepts: [], featured: true },
    { id: 'kanban-board', name: 'Kanban & Task Board', cat: 'business', desc: 'Drag-and-drop project board (Backlog/To Do/In Progress/Done) saved locally + JSON export.', accepts: [], featured: true },
    { id: 'gantt-timeline', name: 'Gantt Timeline Planner', cat: 'business', desc: 'Project schedule with % progress bars, live SVG Gantt chart, CSV & SVG export.', accepts: [] },
    { id: 'resume-builder', name: 'ATS Resume / CV Builder', cat: 'business', desc: 'Clean Classic/Modern/Compact resume templates with live preview, Print & A4 PDF export.', accepts: [], featured: true },
    { id: 'gst-calculator', name: 'GST / VAT & Tax Calculator', cat: 'business', desc: 'India CGST/SGST vs IGST split + global inclusive/exclusive reverse-tax calculator.', accepts: [] },
    { id: 'payslip-generator', name: 'Salary / CTC & Payslip', cat: 'business', desc: 'Branded monthly payslip PDF (PF/PT/TDS, net in words) + annual CTC breakdown.', accepts: [] },
    { id: 'emi-calculator', name: 'EMI & Loan Calculator', cat: 'business', desc: 'Flat vs reducing EMI, prepayment simulator, SVG chart & amortization CSV export.', accepts: [] },
    { id: 'margin-calculator', name: 'Margin, Markup & Break-Even', cat: 'business', desc: 'Profit margin, markup pricing & break-even unit/revenue calculators with live SVG chart.', accepts: [] },

    // Social (5)
    { id: 'social-image-maker', name: 'Social Image Maker', cat: 'social', desc: '14 platform sizes, gradient/pattern backgrounds, photo overlay & PNG/JPG export.', accepts: ['image'], featured: true },
    { id: 'og-preview', name: 'OG Meta & Link Preview', cat: 'social', desc: 'Preview cards for X, LinkedIn, WhatsApp & Slack plus copyable HTML meta tags.', accepts: ['image'] },
    { id: 'social-counter', name: 'Social Character Counter', cat: 'social', desc: 'Live limits for X, LinkedIn, Instagram, YouTube, Threads, Bluesky, TikTok, SEO & SMS.', accepts: [] },
    { id: 'caption-formatter', name: 'Caption & Line Break Studio', cat: 'social', desc: 'Instagram/LinkedIn-safe blank line preservation, hashtag grouping & live post preview.', accepts: ['text'] },
    { id: 'pfp-maker', name: 'Profile Picture Maker', cat: 'social', desc: 'Crop, zoom, add gradient ring border & export circle/squircle/square avatar PNGs.', accepts: ['image'] },

    // Security (4)
    { id: 'aes-encryptor', name: 'AES-256 Text & File Encryptor', cat: 'security', desc: 'Real Web Crypto PBKDF2 + AES-256-GCM encryption/decryption for notes or files offline.', accepts: ['any'], featured: true },
    { id: 'totp-generator', name: 'TOTP / 2FA Code Generator', cat: 'security', desc: 'Offline RFC 6238 authenticator tester (HMAC-SHA1/256) with ring & otpauth:// parser.', accepts: [] },
    { id: 'password-generator', name: 'Password Generator', cat: 'security', desc: 'CSPRNG passwords, passphrases, random strings, secret keys & entropy meter.', accepts: [], featured: true },
    { id: 'text-redactor', name: 'Text Redactor', cat: 'security', desc: 'Auto-mask emails, phones, IPs, URLs, card-like digits & custom keywords.', accepts: ['text'] },

    // Media (5)
    { id: 'media-recorder', name: 'Screen, Mic & Cam Recorder', cat: 'media', desc: 'Screen, mic, cam & Whiteboard+Audio recorder with Visio object board, Undo/Redo & WebM export.', accepts: [], featured: true },
    { id: 'audio-trimmer', name: 'Audio Trimmer & WAV', cat: 'media', desc: 'Live waveform trim, fade in/out, dB gain, mono mix, normalize & 16-bit WAV export.', accepts: ['audio'], featured: true },
    { id: 'audio-inspector', name: 'Audio Inspector', cat: 'media', desc: 'Inspect format, duration, sample rate, WAV/ID3v2 tags, peak/RMS loudness & waveform.', accepts: ['audio'] },
    { id: 'video-frames', name: 'Video Frame Extractor', cat: 'media', desc: 'Scrub local videos, capture PNG/JPG frames, or batch-extract frames into a ZIP archive.', accepts: ['video'], featured: true },
    { id: 'video-to-gif', name: 'Video to GIF Maker', cat: 'media', desc: 'Trim local videos (or demo clip) into optimized animated GIF89a using offline gifenc.', accepts: ['video'], featured: true }
  ];

  const QUICK_IDS = [
    'pdf-protect', 'pdf-unlock', 'word-processor', 'notes-pad',
    'whiteboard-studio', 'visio-studio', 'sticky-board', 'visual-mindmap',
    'api-tester', 'invoice-generator', 'qr-generator', 'media-recorder'
  ];

  const TOP_IDS = [
    'pdf-protect', 'pdf-unlock', 'word-processor', 'notes-pad',
    'whiteboard-studio', 'visio-studio', 'sticky-board', 'visual-mindmap',
    'org-chart-studio', 'api-tester', 'invoice-generator', 'quote-generator',
    'kanban-board', 'gantt-timeline', 'resume-builder', 'mermaid-diagram',
    'qr-generator', 'photo-editor', 'pdf-editor', 'media-recorder'
  ];

  const COMMON_TASKS = [
    { label: 'Protect PDF (Password)', tool: 'pdf-protect' },
    { label: 'Unlock PDF (Remove PW)', tool: 'pdf-unlock' },
    { label: 'Word Studio (.docx)', tool: 'word-processor' },
    { label: 'Quick Notespad', tool: 'notes-pad' },
    { label: 'Freehand Whiteboard', tool: 'whiteboard-studio' },
    { label: 'Visio Flowchart', tool: 'visio-studio' },
    { label: 'Sticky Retro / SWOT', tool: 'sticky-board' },
    { label: 'Org Chart Builder', tool: 'org-chart-studio' },
    { label: 'Visual Mind Map', tool: 'visual-mindmap' },
    { label: 'Test REST / SOAP API', tool: 'api-tester' },
    { label: 'Whiteboard + Audio', tool: 'media-recorder' },
    { label: 'Quote → Invoice', tool: 'quote-generator' }
  ];

  const FAQS = [
    { q: 'How do Protect PDF and Unlock PDF work offline?', a: 'Protect PDF uses pure-JS ISO 32000-1 Standard Security (/V 2 /R 3, RC4-128) with separate User & Owner passwords and print/copy/modify/form permissions. Unlock PDF performs lossless structural RC4 decryption (preserving vector text & layout) when given the valid password, and automatically falls back to high-DPI pdf.js render-rebuild for AES-128/256 PDFs. It never cracks or bypasses unknown passwords.' },
    { q: 'Does Word Studio support real Microsoft Word (.docx) files?', a: 'Yes! Word / Document Studio uses the vendored offline JSZip library to both export valid OOXML .docx files (with headings, bold/italic/underline, tables, borders, page breaks, alignment, headers & footers) and import .docx files locally—plus Print-to-PDF, PDF download, HTML, RTF, Markdown & TXT.' },
    { q: 'What is included in iSmartUtilityKit v3.2?', a: '105 working offline tools across 12 categories—including Protect/Unlock PDF, Word Studio, Notespad, separate Whiteboard, Visio & Flowchart Studio, Sticky/Retro Board, Org Chart, Visual Mind Map, HTTP/REST/SOAP Client, Business CRM/GST/Billing, QR/Barcodes, Media Recorder & AES-256.' },
    { q: 'Are my files, passwords, notes, or documents uploaded anywhere?', a: 'No. Every tool—including PDF encryption/decryption, .docx import/export, Notespad, Word Studio, API Collections, and Visual Boards—runs 100% locally in your browser memory and localStorage.' }
  ];

  const I18N = {
    en: {
      searchEverything: 'Search everything', home: 'Home', allTools: 'All tools', bizHub: 'Business Hub',
      about: 'About', privacy: 'Privacy', settings: 'Settings', recent: 'Recent', favorites: 'Favorites',
      categories: 'Categories', localBadge: 'Local',
      heroTitle: 'Everything you need.', heroRight: 'Right in your', heroWord: 'browser.',
      heroCopy: 'Images. PDFs. Business & GST. Code. Media. Security. All processed directly inside this tab with zero uploads.',
      quickActions: 'Quick actions', commonTasks: 'Common tasks', recentTools: 'Recent tools', yourFavorites: 'Your favorites',
      cats: { images: 'Images', pdf: 'PDF', data: 'Data', developer: 'Developer', text: 'Text', design: 'Design', files: 'Files', utilities: 'Utilities', business: 'Business', social: 'Social', security: 'Security', media: 'Media' }
    },
    es: {
      searchEverything: 'Buscar todo', home: 'Inicio', allTools: 'Herramientas', bizHub: 'Centro Negocios',
      about: 'Acerca de', privacy: 'Privacidad', settings: 'Ajustes', recent: 'Recientes', favorites: 'Favoritos',
      categories: 'Categorías', localBadge: 'Local',
      heroTitle: 'Todo lo que necesitas.', heroRight: 'Directo en tu', heroWord: 'navegador.',
      heroCopy: 'Imágenes. PDFs. Negocios e impuestos. Código. Medios. Seguridad. Todo se procesa localmente sin subir archivos.',
      quickActions: 'Acciones rápidas', commonTasks: 'Tareas comunes', recentTools: 'Recientes', yourFavorites: 'Tus favoritos',
      cats: { images: 'Imágenes', pdf: 'PDF', data: 'Datos', developer: 'Desarrollo', text: 'Texto', design: 'Diseño', files: 'Archivos', utilities: 'Utilidades', business: 'Negocios', social: 'Social', security: 'Seguridad', media: 'Medios' }
    },
    fr: {
      searchEverything: 'Tout rechercher', home: 'Accueil', allTools: 'Tous les outils', bizHub: 'Espace Pro',
      about: 'À propos', privacy: 'Confidentialité', settings: 'Paramètres', recent: 'Récents', favorites: 'Favoris',
      categories: 'Catégories', localBadge: 'Local',
      heroTitle: 'Tout ce dont vous avez besoin.', heroRight: 'Dans votre', heroWord: 'navigateur.',
      heroCopy: 'Images. PDF. Facturation. Code. Médias. Sécurité. Tout est traité localement dans cet onglet sans envoi.',
      quickActions: 'Actions rapides', commonTasks: 'Tâches courantes', recentTools: 'Outils récents', yourFavorites: 'Vos favoris',
      cats: { images: 'Images', pdf: 'PDF', data: 'Données', developer: 'Développeur', text: 'Texte', design: 'Design', files: 'Fichiers', utilities: 'Utilitaires', business: 'Business', social: 'Social', security: 'Sécurité', media: 'Médias' }
    },
    de: {
      searchEverything: 'Alles suchen', home: 'Start', allTools: 'Alle Tools', bizHub: 'Business-Hub',
      about: 'Über', privacy: 'Datenschutz', settings: 'Einstellungen', recent: 'Zuletzt', favorites: 'Favoriten',
      categories: 'Kategorien', localBadge: 'Lokal',
      heroTitle: 'Alles was du brauchst.', heroRight: 'Direkt im', heroWord: 'Browser.',
      heroCopy: 'Bilder. PDFs. Business & Steuern. Code. Medien. Sicherheit. Alles läuft lokal ohne Uploads in diesem Tab.',
      quickActions: 'Schnellzugriff', commonTasks: 'Häufige Aufgaben', recentTools: 'Zuletzt genutzt', yourFavorites: 'Deine Favoriten',
      cats: { images: 'Bilder', pdf: 'PDF', data: 'Daten', developer: 'Entwickler', text: 'Text', design: 'Design', files: 'Dateien', utilities: 'Werkzeuge', business: 'Business', social: 'Social', security: 'Sicherheit', media: 'Medien' }
    },
    hi: {
      searchEverything: 'कुछ भी खोजें', home: 'होम', allTools: 'सभी टूल', bizHub: 'बिज़नेस हब',
      about: 'परिचय', privacy: 'गोपनीयता', settings: 'सेटिंग्स', recent: 'हालिया', favorites: 'पसंदीदा',
      categories: 'श्रेणियाँ', localBadge: 'लोकल',
      heroTitle: 'जो भी आपको चाहिए।', heroRight: 'सीधे आपके', heroWord: 'ब्राउज़र में।',
      heroCopy: 'इमेज, PDF, GST/बिलिंग, कोड, मीडिया और सुरक्षा—सब कुछ बिना किसी अपलोड के सीधे इसी ब्राउज़र टैब में प्रोसेस होता है।',
      quickActions: 'त्वरित कार्य', commonTasks: 'आम काम', recentTools: 'हालिया टूल', yourFavorites: 'आपके पसंदीदा',
      cats: { images: 'इमेज', pdf: 'PDF', data: 'डेटा', developer: 'डेवलपर', text: 'टेक्स्ट', design: 'डिज़ाइन', files: 'फ़ाइलें', utilities: 'यूटिलिटीज़', business: 'बिज़नेस', social: 'सोशल', security: 'सुरक्षा', media: 'मीडिया' }
    }
  };

  function catById(id) { return CATS.find((c) => c.id === id) || CATS[0]; }
  function toolById(id) { return TOOLS.find((t) => t.id === id) || null; }
  function toolsInCat(catId) { return TOOLS.filter((t) => t.cat === catId); }
  function iconSvg(catId, size = 14) {
    const c = catById(catId);
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${c.icon}</svg>`;
  }

  return { CATS, TOOLS, QUICK_IDS, TOP_IDS, COMMON_TASKS, FAQS, I18N, catById, toolById, toolsInCat, iconSvg };
})();
