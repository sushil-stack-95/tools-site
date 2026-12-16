# Image to PDF – Combine Multiple Images into One PDF

## What Is Image to PDF?
This tool combines **multiple images** (JPG, PNG, WebP) into **a single PDF**. Each image becomes one page, in the exact order you select them. It uses `pdf-lib` and runs entirely in your browser.

## How to Use It
1. **Select Images** – Choose multiple files (Ctrl/Cmd + click). Selection order determines page order.
2. **Create PDF** – Click the button and wait for processing.
3. **Download** – Save the resulting `images.pdf` file.

## How It Works
- Loads each image into an `Image` object.
- Draws it onto a canvas at its original resolution.
- Converts it to a PNG blob and embeds it using `pdf-lib`.
- Sets each page size to match the image dimensions (in points, ~1px = 0.75pt).
- Combines all pages into one PDF → `pdf.save()` → Blob → Download.

## Example
- 5 photos (1920×1080 each) → 5-page PDF, ~2.5 MB
- 10 screenshots (1366×768) → 10-page PDF, ~3 MB
- 3 JPG + 2 PNG → 5-page PDF (mixed formats are supported)

## Tips
- **Set the order** – Controlling selection order in file dialogs can be tricky. Rename files first (`1.jpg`, `2.jpg`, etc.) before selecting them.
- **Page size** – Page dimensions match each image. If you want uniform pages, resize all images to the same dimensions first using the Image Resizer tool.
- **Orientation** – Portrait and landscape orientations are handled automatically based on image dimensions.
- **File size** – Images are embedded as PNGs. For a smaller PDF, compress your images first using the Image Compressor.
- **Large batches** – 50+ images may strain browser memory; process in batches of 20–30.
- **Password protection** – This tool does not add passwords. Protect the PDF afterward with a dedicated tool if needed.
