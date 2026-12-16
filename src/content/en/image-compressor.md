# Image Compressor – Compress Images to a Target Size

## What Is Image Compressor?
This tool compresses your image (JPG, PNG, WebP) down to a **target size in KB** without noticeably degrading quality. All processing happens **locally in your browser**—no files are uploaded to any server, keeping your privacy 100% safe.

## How to Use It
1. **Select Image** – Choose a JPG, PNG, or WebP file.
2. **Enter Target Size (KB)** – Specify how small you want the file (e.g., 50 KB, 100 KB, 200 KB; minimum 5 KB).
3. **Compress** – Click the button and wait for processing to finish.
4. **Download** – Save your compressed image.

## How It Works
- Uses the **browser-image-compression** library (WebAssembly-based).
- A binary search algorithm adjusts the quality parameter to get as close as possible to your target size.
- Maximum width/height is capped at 4000px so large images can be handled smoothly.
- Runs in a Web Worker so the UI stays responsive.

## Example
Original: 2.4 MB (2400 KB) photo → Target: 100 KB
- Compressed: ~98 KB (96% reduction)
- Visual quality: Perfectly suitable for web viewing

Original: 500 KB PNG screenshot → Target: 50 KB
- Compressed: ~48 KB
- Text remains legible

## Tips
- **JPG photos** – Yield the best compression and still look great at 80–90% quality.
- **PNG screenshots** – Images with text or graphics should stay sharp; use a higher target size (100–200 KB).
- **WebP format** – Supported by all modern browsers and is 25–35% smaller than JPG at the same quality.
- **Multiple images** – Batch compression is not supported; compress images one by one.
- **Keep target size realistic** – Below 50 KB, photos may show visible artifacts. 100–200 KB is a safe range.
- **Keep a backup** – Do not overwrite your original file; save the compressed version separately.
- **Check dimensions** – Images larger than 4000px are resized. If the original is already small, further compression reduces quality.
