# Split PDF – Extract Selected Pages from a PDF

## What Is Split PDF?
This tool extracts **selected pages** from a PDF into a new PDF file. It supports range syntax like `1-3,5,8-10` (pages 1 through 3, page 5, and pages 8 through 10). Powered by `pdf-lib`, it runs entirely in your browser.

## How to Use It
1. **Select PDF** – Choose a PDF file.
2. **Enter Pages** – Use formats like `1-3,5,8-10`, `1,2,3`, or `5-10`.
3. **Extract Pages** → Download `split.pdf`.

## Page Range Syntax
| Input | Meaning |
|-------|---------|
| `5` | Page 5 only |
| `1-3` | Pages 1, 2, 3 |
| `1-3,5` | Pages 1, 2, 3, and 5 |
| `1-3,5,8-10` | Pages 1, 2, 3, 5, 8, 9, 10 |
| `1,3,5` | Pages 1, 3, 5 (non-continuous) |

Spaces are allowed: `1 - 3, 5` works too.

## How It Works
- Loads the PDF and checks total pages with `getPageCount()`.
- `parseRange()` parses your input and filters valid page numbers (1 to total).
- Copies selected pages into a new document using `copyPages()`.
- Calls `save()` → Download.

## Example
PDF: 12 pages
Input: `1-3,5,8-10`
Output: 7 pages (1, 2, 3, 5, 8, 9, 10) → `split.pdf`

Input: `11-15` (on a 12-page PDF)
Error: "Please enter a valid page range. Total pages: 12"

## Tips
- **Check total pages** – Open the PDF first to verify the total page count before entering a range.
- **Single page** – To extract just one page, enter its number (e.g., `7`).
- **Last pages** – Writing `10-` will cause an error; specify the exact end page (e.g., `10-12`).
- **Reverse order** – `10-1` is not supported; always enter ranges in ascending order.
- **Bookmarks** – Original bookmarks are not preserved in the split PDF.
- **Form fields** – Form fields on the extracted pages are preserved.
- **Large PDFs** – For 500+ page PDFs, check the document structure first so you can enter accurate ranges.
