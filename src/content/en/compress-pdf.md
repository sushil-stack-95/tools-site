# Compress PDF – Reduce PDF File Size

## What Is Compress PDF?
This tool **reduces the file size** of a PDF using `pdf-lib`'s `useObjectStreams: true` option. It performs **structural optimization** by removing duplicate objects and packing data into object streams. It **does not re-compress images**, so visual quality remains identical.

## How to Use It
1. **Select PDF** – Choose your PDF file.
2. **Compress** → Wait for processing to complete.
3. **View Result** – Compare the Original vs. Optimized size (in KB).
4. **Download** – Save your `compressed-filename.pdf`.

## How It Works
- `PDFDocument.load()` → `save({ useObjectStreams: true })`
- Object streams pack multiple small objects into a single stream (a PDF 1.5+ feature).
- Duplicate fonts, images, and patterns are deduplicated.
- Linearization (fast web view) is not added—a separate tool is required for that.

## Example
- Text-heavy PDF (50 pages, 2 MB) → Optimized: **1.6 MB** (20% reduction)
- Form-heavy PDF (10 pages, 500 KB) → Optimized: **480 KB** (4% reduction)
- **Scanned PDF** (images only, 20 pages, 10 MB) → Optimized: **9.8 MB** (2% reduction—images are not compressed)

## Tips
- **Text/form PDFs** – Typically see a 10–30% size reduction. This is the best-case scenario.
- **Scanned/image-heavy PDFs** – This tool will not significantly shrink them. To compress images inside a PDF:
  1. Convert PDF → Images (using pdf.js or an online tool).
  2. Compress each image using the Image Compressor (target 100–200 KB).
  3. Convert Images → PDF using the Image to PDF tool.
- **Already optimized PDFs** – Re-compressing will only save 0–1%.
- **Password-protected PDFs** – Loaded with `ignoreEncryption: true`. The password is not removed, so the output remains password-protected.
- **Quality check** – Open the compressed PDF, select text, and zoom in to verify that quality is unchanged.
- **Batch processing** – Multiple files cannot be compressed at once; process them one by one.
