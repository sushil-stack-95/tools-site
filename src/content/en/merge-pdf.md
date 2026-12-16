# Merge PDF – Combine Multiple PDF Files into One

## What Is Merge PDF?
This tool combines **2 or more PDF files** into **a single PDF**. Pages appear in the exact order you select the files. It uses `pdf-lib` and runs entirely in your browser with no server uploads.

## How to Use It
1. **Select PDF files** – Choose multiple files (minimum 2). The selection order is preserved.
2. Review the file list (`1. file1.pdf`, `2. file2.pdf`, etc.).
3. **Merge** → Download `merged.pdf`.

## How It Works
- Loads each PDF using `PDFDocument.load()` (`ignoreEncryption: true`).
- Copies all pages into a new document using `copyPages()`.
- Appends pages in sequence with `addPage()`.
- Calls `save()` → Blob → Download.

## Example
- `invoice.pdf` (3 pages) + `receipt.pdf` (1 page) + `terms.pdf` (2 pages)
- Result: `merged.pdf` (6 pages) — order: invoice → receipt → terms

## Tips
- **Control the order** – File dialogs can sometimes reorder selections. Rename files first (`1_invoice.pdf`, `2_receipt.pdf`) before selecting them.
- **Password-protected PDFs** – Files load with `ignoreEncryption: true`, but encrypted pages cannot be copied. Remove the password first.
- **Large files** – PDFs with 100+ pages consume significant browser memory. Merge in smaller batches.
- **Duplicate pages** – Selecting the same PDF twice will duplicate its pages. Double-check the list before merging.
- **Bookmarks/Outline** – Bookmarks from original PDFs are not carried over; you will need to add them manually to the merged PDF.
- **Form fields** – Fillable form fields remain functional after merging, as `pdf-lib` preserves them.
