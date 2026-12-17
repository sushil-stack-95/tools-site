import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';

let mupdfPromise = null;

export async function getMuPDF() {
  if (!mupdfPromise) {
    const mupdfUrl = '/mupdf/mupdf.js';
    mupdfPromise = import(/* webpackIgnore: true */ mupdfUrl);
  }
  return mupdfPromise;
}

const DEVANAGARI_RE = /[\u0900-\u097F]/;

function pickStandardFont(item) {
  if (item.isMono) {
    if (item.isBold && item.isItalic) return StandardFonts.CourierBoldOblique;
    if (item.isBold) return StandardFonts.CourierBold;
    if (item.isItalic) return StandardFonts.CourierOblique;
    return StandardFonts.Courier;
  }
  if (item.isSerif) {
    if (item.isBold && item.isItalic) return StandardFonts.TimesRomanBoldItalic;
    if (item.isBold) return StandardFonts.TimesRomanBold;
    if (item.isItalic) return StandardFonts.TimesRomanItalic;
    return StandardFonts.TimesRoman;
  }
  if (item.isBold && item.isItalic) return StandardFonts.HelveticaBoldOblique;
  if (item.isBold) return StandardFonts.HelveticaBold;
  if (item.isItalic) return StandardFonts.HelveticaOblique;
  return StandardFonts.Helvetica;
}

function rgbToHex(c) {
  if (!c || c.length < 3) return '#000000';
  const toHex = (v) => Math.max(0, Math.min(255, Math.round(v * 255))).toString(16).padStart(2, '0');
  return `#${toHex(c[0])}${toHex(c[1])}${toHex(c[2])}`;
}

function hexToRgb(hex) {
  const clean = (hex || '#000000').replace('#', '');
  if (clean.length !== 6) return [0, 0, 0];
  return [
    parseInt(clean.slice(0, 2), 16) / 255,
    parseInt(clean.slice(2, 4), 16) / 255,
    parseInt(clean.slice(4, 6), 16) / 255,
  ];
}

export async function inspectPdf(bytes) {
  const mupdf = await getMuPDF();
  const doc = mupdf.Document.openDocument(bytes, 'application/pdf');
  const pageCount = doc.countPages();
  const pages = [];
  let totalLines = 0;

  for (let i = 0; i < pageCount; i++) {
    const page = doc.loadPage(i);
    const bounds = page.getBounds(); // [x0, y0, x1, y1]
    const width = bounds[2] - bounds[0];
    const height = bounds[3] - bounds[1];
    const stext = page.toStructuredText('preserve-whitespace');

    const lines = [];
    let cur = null;
    stext.walk({
      beginLine(bbox) {
        cur = { bbox, chars: [] };
      },
      onChar(c, origin, font, size, quad, color) {
        if (!cur) return;
        const col = Array.isArray(color) && color.length >= 3
          ? [color[0], color[1], color[2]]
          : Array.isArray(color) && color.length === 1
            ? [color[0], color[0], color[0]]
            : [0, 0, 0];
        cur.chars.push({
          c,
          origin: [origin[0], origin[1]],
          size,
          quad: Array.from(quad),
          color: col,
          fontName: font.getName(),
          isBold: font.isBold(),
          isItalic: font.isItalic(),
          isSerif: font.isSerif(),
          isMono: font.isMono(),
        });
      },
      endLine() {
        if (cur && cur.chars.length) {
          const text = cur.chars.map((x) => x.c).join('');
          if (text.trim().length > 0) {
            const first = cur.chars.find((x) => x.c.trim().length > 0) || cur.chars[0];
            lines.push({
              id: `p${i}-l${lines.length}`,
              pageIndex: i,
              text,
              bbox: Array.from(cur.bbox),
              origin: first.origin,
              size: first.size,
              color: first.color,
              colorHex: rgbToHex(first.color),
              fontName: first.fontName,
              isBold: first.isBold,
              isItalic: first.isItalic,
              isSerif: first.isSerif,
              isMono: first.isMono,
              chars: cur.chars,
            });
          }
        }
        cur = null;
      },
    });

    totalLines += lines.length;
    pages.push({ pageIndex: i, bounds: Array.from(bounds), width, height, lines });
  }

  return {
    pageCount,
    pages,
    hasTextLayer: totalLines > 0,
    quality: totalLines > 0 ? 'excellent' : 'scanned',
  };
}

export async function renderPagePng(bytes, pageIndex, scale = 1.5) {
  const mupdf = await getMuPDF();
  const doc = mupdf.Document.openDocument(bytes, 'application/pdf');
  const page = doc.loadPage(pageIndex);
  const pixmap = page.toPixmap([scale, 0, 0, scale, 0, 0], mupdf.ColorSpace.DeviceRGB, false);
  const pngBytes = pixmap.asPNG();
  const blob = new Blob([pngBytes], { type: 'image/png' });
  return URL.createObjectURL(blob);
}

async function renderUnicodeTextPng(text, size, colorHex, isBold, isItalic) {
  const dpiScale = 4;
  const fontPx = size * dpiScale;
  const weight = isBold ? '700' : '400';
  const style = isItalic ? 'italic' : 'normal';
  const fontSpec = `${style} ${weight} ${fontPx}px "Noto Sans Devanagari", system-ui, sans-serif`;

  const measureCanvas = document.createElement('canvas');
  const mctx = measureCanvas.getContext('2d');
  mctx.font = fontSpec;
  const metrics = mctx.measureText(text);
  const ascent = metrics.actualBoundingBoxAscent || fontPx * 0.8;
  const descent = metrics.actualBoundingBoxDescent || fontPx * 0.25;
  const pad = Math.ceil(fontPx * 0.15);

  const cw = Math.max(4, Math.ceil(metrics.width + pad * 2));
  const ch = Math.max(4, Math.ceil(ascent + descent + pad * 2));

  const canvas = document.createElement('canvas');
  canvas.width = cw;
  canvas.height = ch;
  const ctx = canvas.getContext('2d');
  ctx.font = fontSpec;
  ctx.fillStyle = colorHex || '#000000';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(text, pad, pad + ascent);

  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
  const arrayBuf = await blob.arrayBuffer();
  return {
    pngBytes: new Uint8Array(arrayBuf),
    widthPt: cw / dpiScale,
    heightPt: ch / dpiScale,
    offsetXPt: pad / dpiScale,
    baselineFromBottomPt: (descent + pad) / dpiScale,
  };
}

export async function applyEditsAndSave(originalBytes, pagesMeta, editsMap, addedItems, options = {}) {
  const { scrubMetadata = true, blockEdits = [] } = options;
  const mupdf = await getMuPDF();

  // Step 1: True redaction in MuPDF (removes old glyphs, preserves background/images/lines)
  const mdoc = mupdf.Document.openDocument(originalBytes, 'application/pdf');
  const editedEntries = [];
  const blockEntries = [];
  const blockedLineIds = new Set(blockEdits.flatMap((b) => b.lineIds || []));

  for (const pageMeta of pagesMeta) {
    const pageEdits = pageMeta.lines
      .map((line) => {
        if (blockedLineIds.has(line.id)) return null;
        const edit = editsMap[line.id];
        if (!edit || (edit.text === line.text && edit.colorHex === line.colorHex && edit.size === line.size)) {
          return null;
        }
        return { line, edit };
      })
      .filter(Boolean);

    const pageBlocks = blockEdits.filter((b) => b.pageIndex === pageMeta.pageIndex && b.lineIds?.length > 0);

    if (pageEdits.length === 0 && pageBlocks.length === 0) continue;

    const mpage = mdoc.loadPage(pageMeta.pageIndex);
    for (const { line } of pageEdits) {
      for (const ch of line.chars) {
        if (!ch.c.trim()) continue;
        const [x0, y0, x1, y1, x2, y2, x3, y3] = ch.quad;
        const minX = Math.min(x0, x1, x2, x3);
        const maxX = Math.max(x0, x1, x2, x3);
        const minY = Math.min(y0, y1, y2, y3);
        const maxY = Math.max(y0, y1, y2, y3);
        const padY = Math.min(0.6, (maxY - minY) * 0.08);
        const annot = mpage.createAnnotation('Redact');
        annot.setRect([minX, minY + padY, maxX, maxY - padY]);
      }
      editedEntries.push({ pageMeta, line, edit: editsMap[line.id] });
    }

    for (const blk of pageBlocks) {
      const lines = blk.lineIds
        .map((id) => pageMeta.lines.find((l) => l.id === id))
        .filter(Boolean)
        .sort((a, b) => a.origin[1] - b.origin[1]);
      if (lines.length === 0) continue;
      for (const line of lines) {
        for (const ch of line.chars) {
          if (!ch.c.trim()) continue;
          const [x0, y0, x1, y1, x2, y2, x3, y3] = ch.quad;
          const minX = Math.min(x0, x1, x2, x3);
          const maxX = Math.max(x0, x1, x2, x3);
          const minY = Math.min(y0, y1, y2, y3);
          const maxY = Math.max(y0, y1, y2, y3);
          const padY = Math.min(0.6, (maxY - minY) * 0.08);
          const annot = mpage.createAnnotation('Redact');
          annot.setRect([minX, minY + padY, maxX, maxY - padY]);
        }
      }
      blockEntries.push({ pageMeta, lines, blk });
    }

    // blackBoxes=false, imageMethod=0 (NONE), lineArtMethod=0 (NONE), textMethod=0 (REMOVE)
    mpage.applyRedactions(false, 0, 0, 0);
  }

  // Non-incremental full rewrite with garbage collection
  const redactedBytes = mdoc.saveToBuffer('garbage=compact,compress=yes').asUint8Array();

  // Step 2: Draw replacement & added text with pdf-lib
  const pdfDoc = await PDFDocument.load(redactedBytes);

  if (scrubMetadata) {
    pdfDoc.setTitle('');
    pdfDoc.setAuthor('');
    pdfDoc.setSubject('');
    pdfDoc.setKeywords([]);
    pdfDoc.setCreator('ToolDesk PDF Editor');
    pdfDoc.setProducer('ToolDesk');
  }

  const fontCache = new Map();
  const getFont = async (key) => {
    if (!fontCache.has(key)) {
      fontCache.set(key, await pdfDoc.embedFont(key));
    }
    return fontCache.get(key);
  };

  const warnings = [];

  for (const { pageMeta, line, edit } of editedEntries) {
    if (!edit.text || !edit.text.trim()) continue; // Deleted text intentionally left blank

    const page = pdfDoc.getPage(pageMeta.pageIndex);
    const pageHeight = pageMeta.bounds[3] - pageMeta.bounds[1];
    const pdfX = line.origin[0] + pageMeta.bounds[0];
    const pdfY = pageHeight - line.origin[1] + pageMeta.bounds[1];
    const targetSize = Number(edit.size) || line.size;
    const colorHex = edit.colorHex || line.colorHex;
    const [r, g, b] = hexToRgb(colorHex);

    const needsUnicodeCanvas = DEVANAGARI_RE.test(edit.text) || /[^\x20-\x7E\xA0-\xFF]/.test(edit.text);

    if (needsUnicodeCanvas) {
      const rendered = await renderUnicodeTextPng(edit.text, targetSize, colorHex, line.isBold, line.isItalic);
      const pngImg = await pdfDoc.embedPng(rendered.pngBytes);
      page.drawImage(pngImg, {
        x: pdfX - rendered.offsetXPt,
        y: pdfY - rendered.baselineFromBottomPt,
        width: rendered.widthPt,
        height: rendered.heightPt,
      });
    } else {
      const stdKey = pickStandardFont(line);
      const font = await getFont(stdKey);
      let drawSize = targetSize;
      const origWidth = line.bbox[2] - line.bbox[0];
      const minSize = targetSize * 0.86;
      while (origWidth > 0 && font.widthOfTextAtSize(edit.text, drawSize) > origWidth * 1.18 && drawSize > minSize) {
        drawSize -= 0.25;
      }
      if (drawSize < targetSize) {
        warnings.push(`"${edit.text.slice(0, 24)}" auto-fitted to ${drawSize.toFixed(1)}pt`);
      }
      page.drawText(edit.text, {
        x: pdfX,
        y: pdfY,
        size: drawSize,
        font,
        color: rgb(r, g, b),
      });
    }
  }

  // Draw multi-line / paragraph block edits with automatic word-wrap
  for (const { pageMeta, lines, blk } of blockEntries) {
    if (!blk.text || !blk.text.trim()) continue;
    const page = pdfDoc.getPage(pageMeta.pageIndex);
    const pageHeight = pageMeta.bounds[3] - pageMeta.bounds[1];
    const first = lines[0];
    const targetSize = Number(blk.size) || first.size;
    const colorHex = blk.colorHex || first.colorHex;
    const [r, g, b] = hexToRgb(colorHex);

    const blockLeft = Math.min(...lines.map((l) => l.origin[0]));
    const blockRight = Math.max(...lines.map((l) => l.bbox[2]));
    const maxWidth = Math.max(80, blockRight - blockLeft);
    const lineHeight = lines.length > 1
      ? Math.max(targetSize * 1.15, lines[1].origin[1] - lines[0].origin[1])
      : targetSize * 1.35;

    const stdKey = pickStandardFont(first);
    const font = await getFont(stdKey);

    // Word-wrap paragraphs
    const wrappedLines = [];
    for (const para of blk.text.split(/\r?\n/)) {
      const words = para.split(/\s+/).filter(Boolean);
      if (words.length === 0) {
        wrappedLines.push('');
        continue;
      }
      let cur = words[0];
      for (let wi = 1; wi < words.length; wi++) {
        const candidate = `${cur} ${words[wi]}`;
        const wPt = DEVANAGARI_RE.test(candidate)
          ? candidate.length * targetSize * 0.55
          : font.widthOfTextAtSize(candidate, targetSize);
        if (wPt <= maxWidth) {
          cur = candidate;
        } else {
          wrappedLines.push(cur);
          cur = words[wi];
        }
      }
      wrappedLines.push(cur);
    }

    for (let li = 0; li < wrappedLines.length; li++) {
      const lineText = wrappedLines[li];
      if (!lineText) continue;
      const originY = first.origin[1] + li * lineHeight;
      const pdfX = blockLeft + pageMeta.bounds[0];
      const pdfY = pageHeight - originY + pageMeta.bounds[1];

      if (DEVANAGARI_RE.test(lineText) || /[^\x20-\x7E\xA0-\xFF]/.test(lineText)) {
        const rendered = await renderUnicodeTextPng(lineText, targetSize, colorHex, first.isBold, first.isItalic);
        const pngImg = await pdfDoc.embedPng(rendered.pngBytes);
        page.drawImage(pngImg, {
          x: pdfX - rendered.offsetXPt,
          y: pdfY - rendered.baselineFromBottomPt,
          width: rendered.widthPt,
          height: rendered.heightPt,
        });
      } else {
        page.drawText(lineText, {
          x: pdfX,
          y: pdfY,
          size: targetSize,
          font,
          color: rgb(r, g, b),
        });
      }
    }
  }

  for (const item of addedItems || []) {
    if (!item.coverBg && (!item.text || !item.text.trim())) continue;
    const pageMeta = pagesMeta[item.pageIndex];
    if (!pageMeta) continue;
    const page = pdfDoc.getPage(item.pageIndex);
    const pageHeight = pageMeta.bounds[3] - pageMeta.bounds[1];
    const pdfX = item.x + pageMeta.bounds[0];
    const pdfY = pageHeight - item.y + pageMeta.bounds[1];
    const targetSize = Number(item.size) || 12;
    const colorHex = item.colorHex || '#000000';
    const [r, g, b] = hexToRgb(colorHex);

    // Optional cover patch for scanned / image-based PDFs
    if (item.coverBg) {
      const [br, bg, bb] = hexToRgb(item.bgHex || '#ffffff');
      const boxW = Number(item.w) || 140;
      const boxH = Number(item.h) || Math.max(18, targetSize * 1.4);
      page.drawRectangle({
        x: pdfX - 2,
        y: pdfY - boxH * 0.25,
        width: boxW,
        height: boxH,
        color: rgb(br, bg, bb),
      });
    }

    if (!item.text || !item.text.trim()) continue;

    const needsUnicodeCanvas = DEVANAGARI_RE.test(item.text) || /[^\x20-\x7E\xA0-\xFF]/.test(item.text);
    if (needsUnicodeCanvas) {
      const rendered = await renderUnicodeTextPng(item.text, targetSize, colorHex, false, false);
      const pngImg = await pdfDoc.embedPng(rendered.pngBytes);
      page.drawImage(pngImg, {
        x: pdfX - rendered.offsetXPt,
        y: pdfY - rendered.baselineFromBottomPt,
        width: rendered.widthPt,
        height: rendered.heightPt,
      });
    } else {
      const font = await getFont(StandardFonts.Helvetica);
      page.drawText(item.text, {
        x: pdfX,
        y: pdfY,
        size: targetSize,
        font,
        color: rgb(r, g, b),
      });
    }
  }

  const finalBytes = await pdfDoc.save();

  // Step 3: Self-verification (ensure replaced old strings are gone)
  const verifyDoc = mupdf.Document.openDocument(finalBytes, 'application/pdf');
  let oldTextRemaining = 0;
  for (const { pageMeta, line, edit } of editedEntries) {
    if (!line.text.trim() || edit.text.includes(line.text)) continue;
    const pageText = verifyDoc.loadPage(pageMeta.pageIndex).toStructuredText('').asText();
    if (pageText.includes(line.text.trim())) {
      oldTextRemaining += 1;
    }
  }

  return {
    bytes: finalBytes,
    editCount: editedEntries.length + blockEntries.length + (addedItems?.filter((x) => x.text.trim()).length || 0),
    verified: oldTextRemaining === 0,
    oldTextRemaining,
    warnings,
  };
}
