'use client';
import { useState, useEffect, useRef } from 'react';
import { download } from './ui';
import { inspectPdf, renderPagePng, applyEditsAndSave } from '@/lib/pdfEditor';

const RENDER_SCALE = 1.5;

export default function EditPdf({ dict }) {
  const d = dict.editPdf || {};
  const [fileName, setFileName] = useState('');
  const [pdfBytes, setPdfBytes] = useState(null);
  const [meta, setMeta] = useState(null);
  const [pageIndex, setPageIndex] = useState(0);
  const [pageImgUrl, setPageImgUrl] = useState(null);
  const [edits, setEdits] = useState({});
  const [blockEdits, setBlockEdits] = useState([]);
  const [addedItems, setAddedItems] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [selectedIds, setSelectedIds] = useState([]);
  const [multiMode, setMultiMode] = useState(false);
  const [addMode, setAddMode] = useState(false);
  const [findText, setFindText] = useState('');
  const [replaceText, setReplaceText] = useState('');
  const [scrubMetadata, setScrubMetadata] = useState(true);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const prevUrlRef = useRef(null);

  useEffect(() => {
    if (!pdfBytes || !meta) return;
    let cancelled = false;
    (async () => {
      try {
        const url = await renderPagePng(pdfBytes, pageIndex, RENDER_SCALE);
        if (cancelled) {
          URL.revokeObjectURL(url);
          return;
        }
        if (prevUrlRef.current) URL.revokeObjectURL(prevUrlRef.current);
        prevUrlRef.current = url;
        setPageImgUrl(url);
      } catch (e) {
        if (!cancelled) setError(e.message || 'Failed to render page');
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [pdfBytes, meta, pageIndex]);

  useEffect(() => {
    return () => {
      if (prevUrlRef.current) URL.revokeObjectURL(prevUrlRef.current);
    };
  }, []);

  async function onFilePick(file) {
    if (!file) return;
    setError('');
    setStatus('');
    if (file.size > 50 * 1024 * 1024) {
      setError(d.fileTooLarge || 'File is larger than 50 MB limit.');
      return;
    }
    setBusy(true);
    try {
      const buf = new Uint8Array(await file.arrayBuffer());
      const info = await inspectPdf(buf);
      setFileName(file.name);
      setPdfBytes(buf);
      setMeta(info);
      setPageIndex(0);
      setEdits({});
      setBlockEdits([]);
      setAddedItems([]);
      setSelectedId(null);
      setSelectedIds([]);
      setMultiMode(false);
      setAddMode(info.quality === 'scanned');
    } catch (e) {
      setError(e.message || d.loadError || 'Could not open PDF. Make sure it is not password-protected.');
    } finally {
      setBusy(false);
    }
  }

  const currentPage = meta?.pages?.[pageIndex] || null;
  const selectedLine = currentPage?.lines?.find((l) => l.id === selectedId) || null;
  const selectedEdit = selectedLine ? (edits[selectedLine.id] || {
    text: selectedLine.text,
    size: Number(selectedLine.size.toFixed(1)),
    colorHex: selectedLine.colorHex,
  }) : null;

  const updateSelected = (patch) => {
    if (!selectedLine) return;
    setEdits((prev) => ({
      ...prev,
      [selectedLine.id]: {
        text: prev[selectedLine.id]?.text ?? selectedLine.text,
        size: prev[selectedLine.id]?.size ?? Number(selectedLine.size.toFixed(1)),
        colorHex: prev[selectedLine.id]?.colorHex ?? selectedLine.colorHex,
        ...patch,
      },
    }));
  };

  const resetSelected = () => {
    if (!selectedLine) return;
    setEdits((prev) => {
      const next = { ...prev };
      delete next[selectedLine.id];
      return next;
    });
  };

  const handleFindReplaceAll = () => {
    if (!meta || !findText) return;
    let count = 0;
    const next = { ...edits };
    for (const p of meta.pages) {
      for (const line of p.lines) {
        const curText = next[line.id]?.text ?? line.text;
        if (curText.includes(findText)) {
          next[line.id] = {
            text: curText.split(findText).join(replaceText),
            size: next[line.id]?.size ?? Number(line.size.toFixed(1)),
            colorHex: next[line.id]?.colorHex ?? line.colorHex,
          };
          count += 1;
        }
      }
    }
    setEdits(next);
    setStatus(count > 0 ? `Replaced in ${count} line(s).` : 'No matching text found.');
  };

  const handleCanvasClick = (e) => {
    if (!addMode || !currentPage) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = ((e.clientX - rect.left) / rect.width) * currentPage.width;
    const clickY = ((e.clientY - rect.top) / rect.height) * currentPage.height;
    const id = `add-${Date.now()}`;
    setAddedItems((prev) => [
      ...prev,
      {
        id,
        pageIndex,
        x: clickX,
        y: clickY,
        text: 'New Text',
        size: 14,
        colorHex: '#111111',
        coverBg: meta?.quality === 'scanned',
        bgHex: '#ffffff',
        w: 150,
        h: 22,
      },
    ]);
    setAddMode(false);
  };

  const editCount = Object.keys(edits).filter((id) => {
    const line = meta?.pages?.flatMap((p) => p.lines).find((l) => l.id === id);
    if (!line) return false;
    const e = edits[id];
    return e.text !== line.text || e.colorHex !== line.colorHex || e.size !== Number(line.size.toFixed(1));
  }).length + blockEdits.length + addedItems.filter((x) => x.text.trim()).length;

  const activeBlock = selectedIds.length >= 2
    ? blockEdits.find((b) => b.pageIndex === pageIndex && b.lineIds.join(',') === selectedIds.join(','))
    : null;

  const selectedLinesList = currentPage?.lines
    ?.filter((l) => selectedIds.includes(l.id))
    .sort((a, b) => a.origin[1] - b.origin[1]) || [];

  const updateBlockEdit = (patch) => {
    if (selectedLinesList.length < 2) return;
    const sortedIds = selectedLinesList.map((l) => l.id);
    const key = sortedIds.join(',');
    const defaultText = selectedLinesList.map((l) => l.text).join(' ');
    const first = selectedLinesList[0];

    setBlockEdits((prev) => {
      const idx = prev.findIndex((b) => b.pageIndex === pageIndex && b.lineIds.join(',') === key);
      const base = idx >= 0 ? prev[idx] : {
        pageIndex,
        lineIds: sortedIds,
        text: defaultText,
        size: Number(first.size.toFixed(1)),
        colorHex: first.colorHex,
      };
      const updated = { ...base, ...patch };
      if (idx >= 0) {
        return prev.map((b, i) => (i === idx ? updated : b));
      }
      return [...prev, updated];
    });
  };

  async function handleSave() {
    if (!pdfBytes || !meta) return;
    setBusy(true);
    setError('');
    setStatus('');
    try {
      const res = await applyEditsAndSave(pdfBytes, meta.pages, edits, addedItems, { scrubMetadata, blockEdits });
      download(new Blob([res.bytes], { type: 'application/pdf' }), `edited-${fileName || 'document.pdf'}`);
      const verifyNote = res.verified
        ? (d.verifiedMsg || 'Old text permanently removed.')
        : (d.verifyWarn || 'Saved. Some original text may still appear elsewhere on the page.');
      setStatus(`✓ ${res.editCount} edit(s) saved. ${verifyNote}`);
    } catch (e) {
      setError(e.message || 'Failed to save PDF');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="tool" style={{ maxWidth: '100%' }}>
      <label className="field">
        <span>{d.selectPdf || 'Select PDF to Edit (100% in your browser)'}</span>
        <input type="file" accept="application/pdf" onChange={(e) => onFilePick(e.target.files[0])} />
      </label>

      {busy && <p className="muted">{d.processing || 'Processing PDF in browser...'}</p>}
      {error && <p className="error">{error}</p>}

      {meta && currentPage && (
        <>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px', padding: '10px', borderRadius: '8px', background: 'var(--bg)', border: '1px solid var(--border)' }}>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
              <span className="hero-badge" style={{ margin: 0 }}>
                {meta.quality === 'excellent' ? (d.qualityExcellent || 'Editable Text Layer') : (d.qualityScanned || 'Scanned PDF (Add Text Mode)')}
              </span>
              <span className="muted" style={{ fontSize: '13px' }}>
                {meta.pageCount} {meta.pageCount === 1 ? 'page' : 'pages'} • {editCount} edit(s)
              </span>
            </div>
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              <button
                type="button"
                className={`tab-btn ${multiMode ? 'active' : ''}`}
                onClick={() => {
                  setMultiMode((v) => !v);
                  setAddMode(false);
                  setSelectedId(null);
                  setSelectedIds([]);
                }}
              >
                {multiMode ? '✓ Multi-Line ON' : '☰ Multi-Line Select'}
              </button>
              <button type="button" className={`tab-btn ${addMode ? 'active' : ''}`} onClick={() => { setAddMode((v) => !v); setMultiMode(false); }}>
                {addMode ? (d.clickToPlace || 'Click Page to Place...') : (d.addText || '+ Add Text')}
              </button>
              <button type="button" className="tab-btn" onClick={() => { setEdits({}); setBlockEdits([]); setAddedItems([]); setSelectedId(null); setSelectedIds([]); setStatus(''); }}>
                {d.resetAll || 'Reset All'}
              </button>
              <button type="button" className="btn" disabled={busy || editCount === 0} onClick={handleSave}>
                {d.saveDownload || 'Save & Download PDF'}
              </button>
            </div>
          </div>

          {/* Find & Replace Bar */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
            <input
              type="text"
              placeholder={d.findPlaceholder || 'Find text (e.g. old name)'}
              value={findText}
              onChange={(e) => setFindText(e.target.value)}
              style={{ flex: '1 1 160px' }}
            />
            <input
              type="text"
              placeholder={d.replacePlaceholder || 'Replace with (English or हिन्दी)'}
              value={replaceText}
              onChange={(e) => setReplaceText(e.target.value)}
              style={{ flex: '1 1 160px' }}
            />
            <button type="button" className="tab-btn" onClick={handleFindReplaceAll} disabled={!findText}>
              {d.replaceAll || 'Replace All'}
            </button>
          </div>

          {/* Multi-Line / Paragraph Block Editor */}
          {selectedLinesList.length >= 2 && (
            <div style={{ padding: '12px', marginBottom: '12px', borderRadius: '8px', background: 'var(--bg)', border: '1px solid var(--brand)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <strong style={{ fontSize: '14px' }}>Edit {selectedLinesList.length} Selected Lines (Auto-Wrap)</strong>
                <button type="button" className="tab-btn" onClick={() => setSelectedIds([])} style={{ padding: '4px 10px', fontSize: '12px' }}>
                  Clear Selection
                </button>
              </div>
              <textarea
                rows={4}
                value={activeBlock ? activeBlock.text : selectedLinesList.map((l) => l.text).join(' ')}
                onChange={(e) => updateBlockEdit({ text: e.target.value })}
                style={{ marginBottom: '8px' }}
              />
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center', fontSize: '13px' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span>{d.fontSize || 'Size'}:</span>
                  <input
                    type="number"
                    step="0.5"
                    min="5"
                    max="72"
                    value={activeBlock ? activeBlock.size : Number(selectedLinesList[0].size.toFixed(1))}
                    onChange={(e) => updateBlockEdit({ size: Number(e.target.value) })}
                    style={{ width: '72px', padding: '4px 8px' }}
                  />
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span>{d.color || 'Color'}:</span>
                  <input
                    type="color"
                    value={activeBlock ? activeBlock.colorHex : selectedLinesList[0].colorHex}
                    onChange={(e) => updateBlockEdit({ colorHex: e.target.value })}
                    style={{ width: '36px', height: '28px', padding: '1px' }}
                  />
                </label>
              </div>
            </div>
          )}

          {/* Selected Line Inspector */}
          {!multiMode && selectedIds.length < 2 && selectedLine && selectedEdit && (
            <div style={{ padding: '12px', marginBottom: '12px', borderRadius: '8px', background: 'var(--bg)', border: '1px solid var(--brand)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <strong style={{ fontSize: '14px' }}>{d.editingText || 'Edit Selected Text'}</strong>
                <button type="button" className="tab-btn" onClick={resetSelected} style={{ padding: '4px 10px', fontSize: '12px' }}>
                  {d.resetItem || 'Revert'}
                </button>
              </div>
              <input
                type="text"
                value={selectedEdit.text}
                onChange={(e) => updateSelected({ text: e.target.value })}
                style={{ marginBottom: '8px' }}
              />
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center', fontSize: '13px' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span>{d.fontSize || 'Size'}:</span>
                  <input
                    type="number"
                    step="0.5"
                    min="5"
                    max="72"
                    value={selectedEdit.size}
                    onChange={(e) => updateSelected({ size: Number(e.target.value) })}
                    style={{ width: '72px', padding: '4px 8px' }}
                  />
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span>{d.color || 'Color'}:</span>
                  <input
                    type="color"
                    value={selectedEdit.colorHex}
                    onChange={(e) => updateSelected({ colorHex: e.target.value })}
                    style={{ width: '36px', height: '28px', padding: '1px' }}
                  />
                </label>
                <span className="muted">{selectedLine.fontName}</span>
              </div>
            </div>
          )}

          {/* Added / Cover-Patch Items Editor */}
          {addedItems.filter((a) => a.pageIndex === pageIndex).map((item) => (
            <div key={item.id} style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '8px', flexWrap: 'wrap', padding: '8px', borderRadius: '8px', background: 'var(--bg)', border: '1px solid var(--border)' }}>
              <input
                type="text"
                value={item.text}
                onChange={(e) => setAddedItems((prev) => prev.map((x) => (x.id === item.id ? { ...x, text: e.target.value } : x)))}
                style={{ flex: '1 1 180px' }}
              />
              <input
                type="number"
                title="Font Size"
                value={item.size}
                min="6"
                max="72"
                onChange={(e) => setAddedItems((prev) => prev.map((x) => (x.id === item.id ? { ...x, size: Number(e.target.value) } : x)))}
                style={{ width: '62px' }}
              />
              <input
                type="color"
                title="Text Color"
                value={item.colorHex}
                onChange={(e) => setAddedItems((prev) => prev.map((x) => (x.id === item.id ? { ...x, colorHex: e.target.value } : x)))}
                style={{ width: '34px', height: '32px', padding: '1px' }}
              />
              <label style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px' }}>
                <input
                  type="checkbox"
                  checked={Boolean(item.coverBg)}
                  onChange={(e) => setAddedItems((prev) => prev.map((x) => (x.id === item.id ? { ...x, coverBg: e.target.checked } : x)))}
                  style={{ width: 'auto' }}
                />
                Cover BG
              </label>
              {item.coverBg && (
                <>
                  <input
                    type="color"
                    title="Cover Background Color"
                    value={item.bgHex || '#ffffff'}
                    onChange={(e) => setAddedItems((prev) => prev.map((x) => (x.id === item.id ? { ...x, bgHex: e.target.value } : x)))}
                    style={{ width: '34px', height: '32px', padding: '1px' }}
                  />
                  <input
                    type="number"
                    title="Box Width"
                    value={item.w || 150}
                    min="20"
                    max="600"
                    onChange={(e) => setAddedItems((prev) => prev.map((x) => (x.id === item.id ? { ...x, w: Number(e.target.value) } : x)))}
                    style={{ width: '64px' }}
                  />
                  <input
                    type="number"
                    title="Box Height"
                    value={item.h || 22}
                    min="10"
                    max="200"
                    onChange={(e) => setAddedItems((prev) => prev.map((x) => (x.id === item.id ? { ...x, h: Number(e.target.value) } : x)))}
                    style={{ width: '58px' }}
                  />
                </>
              )}
              <button type="button" className="tab-btn" onClick={() => setAddedItems((prev) => prev.filter((x) => x.id !== item.id))}>✕</button>
            </div>
          ))}

          {/* Page Navigation */}
          {meta.pageCount > 1 && (
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center', justifyContent: 'center', marginBottom: '10px' }}>
              <button type="button" className="tab-btn" disabled={pageIndex === 0} onClick={() => { setPageIndex((p) => p - 1); setSelectedId(null); }}>
                ← Prev
              </button>
              <span className="muted" style={{ fontSize: '13px' }}>Page {pageIndex + 1} / {meta.pageCount}</span>
              <button type="button" className="tab-btn" disabled={pageIndex >= meta.pageCount - 1} onClick={() => { setPageIndex((p) => p + 1); setSelectedId(null); }}>
                Next →
              </button>
            </div>
          )}

          {/* Interactive Page Preview */}
          <p className="muted" style={{ fontSize: '12px', margin: '0 0 6px' }}>
            {addMode ? (d.addHint || 'Click anywhere on the page to place new text.') : (d.clickHint || 'Click any highlighted text on the page to edit it.')}
          </p>
          <div
            onClick={handleCanvasClick}
            style={{
              position: 'relative',
              width: '100%',
              border: '1px solid var(--border)',
              borderRadius: '8px',
              overflow: 'hidden',
              cursor: addMode ? 'crosshair' : 'default',
              background: '#fff',
            }}
          >
            {pageImgUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={pageImgUrl} alt={`Page ${pageIndex + 1}`} style={{ display: 'block', width: '100%', height: 'auto' }} />
            )}

            {currentPage.lines.map((line) => {
              const edit = edits[line.id];
              const isInBlock = blockEdits.some((b) => b.pageIndex === pageIndex && b.lineIds.includes(line.id));
              const isModified = isInBlock || Boolean(edit && (edit.text !== line.text || edit.colorHex !== line.colorHex || edit.size !== Number(line.size.toFixed(1))));
              const isSelected = selectedId === line.id || selectedIds.includes(line.id);
              const leftPct = (line.bbox[0] / currentPage.width) * 100;
              const topPct = (line.bbox[1] / currentPage.height) * 100;
              const widthPct = ((line.bbox[2] - line.bbox[0]) / currentPage.width) * 100;
              const heightPct = ((line.bbox[3] - line.bbox[1]) / currentPage.height) * 100;

              return (
                <button
                  key={line.id}
                  type="button"
                  title={isModified ? `${line.text} → ${edit?.text || '(block)'}` : line.text}
                  onClick={(e) => {
                    e.stopPropagation();
                    setAddMode(false);
                    if (multiMode || e.shiftKey) {
                      setSelectedId(null);
                      setSelectedIds((prev) =>
                        prev.includes(line.id) ? prev.filter((x) => x !== line.id) : [...prev, line.id]
                      );
                    } else {
                      setSelectedIds([]);
                      setSelectedId(line.id);
                    }
                  }}
                  style={{
                    position: 'absolute',
                    left: `${leftPct}%`,
                    top: `${topPct}%`,
                    width: `${Math.max(widthPct, 2)}%`,
                    height: `${Math.max(heightPct, 1.5)}%`,
                    padding: 0,
                    border: isSelected ? '2px solid #1a73e8' : isModified ? '1.5px solid #16a34a' : '1px dashed rgba(26,115,232,0.35)',
                    background: isModified ? 'rgba(22,163,74,0.16)' : isSelected ? 'rgba(26,115,232,0.14)' : 'transparent',
                    cursor: 'pointer',
                    borderRadius: '2px',
                  }}
                />
              );
            })}

            {addedItems.filter((a) => a.pageIndex === pageIndex).map((item) => (
              <div
                key={item.id}
                style={{
                  position: 'absolute',
                  left: `${(item.x / currentPage.width) * 100}%`,
                  top: `${(item.y / currentPage.height) * 100}%`,
                  width: item.coverBg ? `${((item.w || 150) / currentPage.width) * 100}%` : 'auto',
                  height: item.coverBg ? `${((item.h || 22) / currentPage.height) * 100}%` : 'auto',
                  transform: 'translateY(-75%)',
                  color: item.colorHex,
                  fontSize: '12px',
                  fontWeight: 600,
                  background: item.coverBg ? (item.bgHex || '#ffffff') : 'rgba(26,115,232,0.12)',
                  border: '1px solid #1a73e8',
                  padding: '1px 4px',
                  borderRadius: '2px',
                  pointerEvents: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  overflow: 'hidden',
                }}
              >
                {item.text}
              </div>
            ))}
          </div>

          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '12px', fontSize: '13px' }}>
            <input type="checkbox" checked={scrubMetadata} onChange={(e) => setScrubMetadata(e.target.checked)} style={{ width: 'auto' }} />
            <span>{d.scrubMetadata || 'Scrub PDF metadata (Title, Author) for privacy'}</span>
          </label>
        </>
      )}

      {status && (
        <div className="result" style={{ marginTop: '12px' }}>
          <div><span>{status}</span></div>
        </div>
      )}

      <p className="muted" style={{ fontSize: '12px', marginTop: '12px' }}>
        {d.disclaimer || 'Runs 100% locally in your browser. Please edit only documents you own or are authorized to modify.'}
      </p>
    </div>
  );
}
