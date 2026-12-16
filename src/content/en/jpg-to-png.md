# JPG to PNG Converter – Convert Image Formats

## What Is the Format Converter?
This tool converts images between **JPG, PNG, and WebP**. Conversion happens directly in your browser using the Canvas API—no files are ever sent to a server.

## How to Use It
1. **Select Image** – Choose any JPG, PNG, or WebP file.
2. **Convert to** – Select PNG, JPG, or WebP.
3. **Convert & Download** – Download your image in the new format.

## How It Works
- Loads the image into an `Image` object.
- Creates a `canvas` with the same dimensions.
- **For JPG output**, fills a white background (since JPG does not support transparency).
- Calls `canvas.toBlob()` to generate the desired format (PNG/JPG/WebP).
- Automatically updates the file extension.

## When to Use Which Format?

| Format | Best For | Transparency | Size |
|--------|----------|--------------|------|
| **JPG** | Photos, complex images | ❌ | Small (lossy) |
| **PNG** | Screenshots, logos, text, graphics | ✅ | Large (lossless) |
| **WebP** | Web use, modern browsers | ✅ | 25–35% smaller than JPG/PNG |

## Example
- **PNG screenshot (200 KB) → JPG 92% quality** → ~60 KB (70% reduction). Text may appear slightly blurred.
- **JPG photo (500 KB) → PNG** → ~1.2 MB (larger file, same quality).
- **JPG → WebP** → ~350 KB (30% smaller, same quality).

## Tips
- **Photos → JPG/WebP** – Save storage space. WebP is ideal if your target browsers support it.
- **Screenshots/Logos → PNG** – Best when you need sharp edges or transparency.
- **Transparent PNG → JPG** – A white background is added automatically. If you want a different background color, add it in an image editor first.
- **WebP support** – Supported by Chrome, Firefox, Edge, and Safari (14+). Use the `<picture>` tag as a fallback for older browsers.
- **Avoid quality loss** – Do not convert JPG → JPG (double compression). Always convert from the original file.
- **Batch conversion** – Multiple files cannot be converted at once; process them one by one.
