# Inkleaf

A handwritten notebook app that runs in the browser, written for iPadOS 15 and later.
Notes are stored only on the device, in the browser. Nothing is uploaded.

It is a static site with no build step: `index.html` is the whole app, `sw.js` makes it work offline,
and `lib/` holds jsPDF and PDF.js for PDF export and import. When a file in `lib/` or an icon changes, raise `NAME` in `sw.js`.

Features beyond basic writing: pen styles, palettes and saved pens (tap a tool twice), audio recordings that replay with the handwriting, study tape, scheduled page revision,
hold-to-tidy shapes, links between pages, folders, page history and a 30-day Recently deleted area.

Storage is IndexedDB (`inkleaf`, version 2): `books`, `pages`, `pics` (pictures), `snaps` (page history) and `audio`.
