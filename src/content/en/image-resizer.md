# Image Resizer – Change Width & Height with Aspect Ratio

## What Is Image Resizer?
This tool changes an image's **width and height (in pixels)**. The **aspect ratio lock** prevents proportions from distorting. Resizing happens directly in your browser using the Canvas API—nothing is uploaded.

## How to Use It
1. **Select Image** – View the original dimensions (e.g., 1920×1080).
2. **Enter Width or Height** – Entering one automatically adjusts the other when the lock is enabled.
3. **Aspect Ratio Lock** – Keep it ON (default) to avoid stretching, or turn it OFF if you need exact dimensions.
4. **Resize & Download** – Download your resized image.

## How It Works
- Loads the original image into an `Image` object.
- Creates a `canvas` element with the target dimensions.
- Draws the original image onto the canvas at the new size using `drawImage()`.
- Exports via `canvas.toBlob()` as JPG (92% quality) or PNG (lossless).
- Format: PNG inputs output PNG; all other formats output JPG.

## Example
Original: 4000×3000 (12 MP photo), 4.2 MB
- Target: Width 1200 px, Lock ON → Height 900 px
- Result: 1200×900, ~280 KB (JPG 92%)
- Use case: Website uploads, email attachments, social media

Original: 800×600 PNG screenshot
- Target: Width 1200, Lock OFF, Height 400
- Result: 1200×400 (stretched)—avoid unless specifically needed

## Tips
- **Downscale only** – Upscaling a small image degrades quality. Use an AI upscaler if you need to enlarge an image.
- **Social media sizes:**
  - Instagram post: 1080×1080
  - Instagram story: 1080×1920
  - Facebook cover: 820×312
  - LinkedIn post: 1200×627
  - Twitter header: 1500×500
- **For print** – Use 300 DPI. A 6×4 inch print requires 1800×1200 px.
- **Keep Lock ON** – In 99% of cases, you should preserve the original aspect ratio.
- **Format choice:** Photos → JPG (smaller size); Logos/text → PNG (transparent background, sharp edges).
- **Batch resizing** – Multiple images cannot be resized at once; process them one by one.
