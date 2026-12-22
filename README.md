# Inkleaf

A handwritten notebook app that runs in the browser, written for iPadOS 15 and later.
Notes are stored only on the device, in the browser. Nothing is uploaded.

It is a static site with no build step: `index.html` is the whole app, `sw.js` makes it work offline,
and `lib/` holds jsPDF and PDF.js for PDF export and import. When a file in `lib/` or an icon changes, raise `NAME` in `sw.js`.
