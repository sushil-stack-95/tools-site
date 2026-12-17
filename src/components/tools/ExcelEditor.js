'use client';
import { useState } from 'react';
import ExcelJS from 'exceljs';
import { download } from './ui';

const SAMPLE_ROWS = [
  ['Product', 'Category', 'Qty', 'Price'],
  ['Laptop', 'Electronics', '2', '55000'],
  ['Mouse', 'Accessories', '5', '800'],
  ['Keyboard', 'Accessories', '3', '1500'],
  ['Monitor', 'Electronics', '1', '18000'],
];

function parseCsv(text) {
  return text
    .split(/\r?\n/)
    .filter((line) => line.length > 0)
    .map((line) => line.split(',').map((cell) => cell.replace(/^"|"$/g, '').trim()));
}

function toCsv(rows) {
  return rows
    .map((r) =>
      r
        .map((v) => {
          const s = String(v ?? '');
          return s.includes(',') || s.includes('"') || s.includes('\n') ? `"${s.replace(/"/g, '""')}"` : s;
        })
        .join(',')
    )
    .join('\n');
}

export default function ExcelEditor() {
  const [fileName, setFileName] = useState('sample-sheet.xlsx');
  const [sheets, setSheets] = useState([{ name: 'Sheet1', rows: SAMPLE_ROWS }]);
  const [activeSheet, setActiveSheet] = useState(0);
  const [findVal, setFindVal] = useState('');
  const [replaceVal, setReplaceVal] = useState('');
  const [sortCol, setSortCol] = useState(0);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');

  const current = sheets[activeSheet] || { name: 'Sheet1', rows: [] };
  const rows = current.rows;
  const colCount = Math.max(1, ...rows.map((r) => r.length));

  const setCurrentRows = (updater) => {
    setSheets((prev) =>
      prev.map((s, idx) => (idx === activeSheet ? { ...s, rows: typeof updater === 'function' ? updater(s.rows) : updater } : s))
    );
  };

  async function onUpload(file) {
    if (!file) return;
    setError('');
    setStatus('');
    try {
      setFileName(file.name);
      if (file.name.toLowerCase().endsWith('.csv')) {
        const text = await file.text();
        const parsed = parseCsv(text);
        setSheets([{ name: 'Sheet1', rows: parsed.length ? parsed : [['']] }]);
        setActiveSheet(0);
        setStatus(`Loaded ${parsed.length} rows from CSV.`);
        return;
      }
      const wb = new ExcelJS.Workbook();
      await wb.xlsx.load(await file.arrayBuffer());
      const loaded = [];
      wb.eachSheet((ws) => {
        const sheetRows = [];
        ws.eachRow({ includeEmpty: false }, (row) => {
          const vals = row.values.slice(1).map((v) => {
            if (v && typeof v === 'object') {
              if ('result' in v) return String(v.result ?? '');
              if ('text' in v) return String(v.text ?? '');
              if (v instanceof Date) return v.toISOString().slice(0, 10);
            }
            return String(v ?? '');
          });
          sheetRows.push(vals);
        });
        loaded.push({ name: ws.name, rows: sheetRows.length ? sheetRows : [['']] });
      });
      if (!loaded.length) throw new Error('No sheets found in workbook.');
      setSheets(loaded);
      setActiveSheet(0);
      setStatus(`Loaded ${loaded.length} sheet(s) from ${file.name}.`);
    } catch (e) {
      setError(e.message || 'Could not read file. Upload a valid .xlsx or .csv file.');
    }
  }

  const updateCell = (rIdx, cIdx, value) => {
    setCurrentRows((prev) =>
      prev.map((r, ri) => {
        if (ri !== rIdx) return r;
        const next = [...r];
        while (next.length <= cIdx) next.push('');
        next[cIdx] = value;
        return next;
      })
    );
  };

  const addRow = () => {
    setCurrentRows((prev) => [...prev, Array(colCount).fill('')]);
    setStatus('Added a new row.');
  };

  const addColumn = () => {
    setCurrentRows((prev) =>
      prev.map((r, i) => [...r, i === 0 ? `Column ${colCount + 1}` : ''])
    );
    setStatus('Added a new column.');
  };

  const deleteRow = (rIdx) => {
    setCurrentRows((prev) => prev.filter((_, i) => i !== rIdx));
  };

  const removeEmptyRows = () => {
    const before = rows.length;
    const cleaned = rows.filter((r) => r.some((c) => String(c ?? '').trim() !== ''));
    setCurrentRows(cleaned.length ? cleaned : [['']]);
    setStatus(`Removed ${before - cleaned.length} empty row(s).`);
  };

  const removeDuplicates = () => {
    const seen = new Set();
    const out = [];
    for (const r of rows) {
      const key = JSON.stringify(r.map((c) => String(c ?? '').trim()));
      if (!seen.has(key)) {
        seen.add(key);
        out.push(r);
      }
    }
    setCurrentRows(out);
    setStatus(`Removed ${rows.length - out.length} duplicate row(s).`);
  };

  const trimSpaces = () => {
    setCurrentRows((prev) => prev.map((r) => r.map((c) => String(c ?? '').trim())));
    setStatus('Trimmed extra spaces from all cells.');
  };

  const sortRows = (dir) => {
    if (rows.length <= 1) return;
    const [header, ...body] = rows;
    const sorted = [...body].sort((a, b) => {
      const av = String(a[sortCol] ?? '');
      const bv = String(b[sortCol] ?? '');
      const an = Number(av);
      const bn = Number(bv);
      if (!Number.isNaN(an) && !Number.isNaN(bn) && av !== '' && bv !== '') {
        return dir === 'asc' ? an - bn : bn - an;
      }
      return dir === 'asc' ? av.localeCompare(bv) : bv.localeCompare(av);
    });
    setCurrentRows([header, ...sorted]);
    setStatus(`Sorted by "${header[sortCol] || `Col ${sortCol + 1}`}" (${dir.toUpperCase()}).`);
  };

  const addSumRow = () => {
    if (rows.length <= 1) return;
    const body = rows.slice(1);
    const totalRow = Array.from({ length: colCount }, (_, ci) => {
      if (ci === 0) return 'Total';
      const nums = body.map((r) => Number(r[ci])).filter((n) => !Number.isNaN(n) && Number.isFinite(n));
      if (nums.length === 0) return '';
      const sum = nums.reduce((a, b) => a + b, 0);
      return Number.isInteger(sum) ? String(sum) : sum.toFixed(2);
    });
    setCurrentRows((prev) => [...prev, totalRow]);
    setStatus('Added Total (SUM) row.');
  };

  const findAndReplace = () => {
    if (!findVal) return;
    let count = 0;
    const updated = rows.map((r) =>
      r.map((c) => {
        const s = String(c ?? '');
        if (s.includes(findVal)) {
          count += 1;
          return s.split(findVal).join(replaceVal);
        }
        return s;
      })
    );
    setCurrentRows(updated);
    setStatus(count > 0 ? `Replaced in ${count} cell(s).` : 'No matching cells found.');
  };

  async function exportXlsx() {
    const wb = new ExcelJS.Workbook();
    for (const s of sheets) {
      const ws = wb.addWorksheet(s.name || 'Sheet1');
      s.rows.forEach((r, idx) => {
        const added = ws.addRow(r);
        if (idx === 0) {
          added.font = { bold: true };
        }
      });
    }
    const buf = await wb.xlsx.writeBuffer();
    const outName = fileName.replace(/\.(xlsx|xls|csv)$/i, '') + '-edited.xlsx';
    download(new Blob([buf], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }), outName);
  }

  function exportCsv() {
    const csv = toCsv(rows);
    const outName = fileName.replace(/\.(xlsx|xls|csv)$/i, '') + '-edited.csv';
    download(new Blob([csv], { type: 'text/csv;charset=utf-8;' }), outName);
  }

  return (
    <div className="tool" style={{ maxWidth: '100%' }}>
      <label className="field">
        <span>Upload Excel (.xlsx) or CSV File (100% in your browser)</span>
        <input type="file" accept=".xlsx,.csv" onChange={(e) => onUpload(e.target.files[0])} />
      </label>

      {error && <p className="error">{error}</p>}

      {sheets.length > 1 && (
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '10px' }}>
          {sheets.map((s, idx) => (
            <button
              key={s.name + idx}
              type="button"
              className={`tab-btn ${idx === activeSheet ? 'active' : ''}`}
              onClick={() => setActiveSheet(idx)}
            >
              {s.name}
            </button>
          ))}
        </div>
      )}

      {/* Smart Actions Bar */}
      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '10px' }}>
        <button type="button" className="tab-btn" onClick={addRow}>+ Row</button>
        <button type="button" className="tab-btn" onClick={addColumn}>+ Column</button>
        <button type="button" className="tab-btn" onClick={removeEmptyRows}>Remove Empty</button>
        <button type="button" className="tab-btn" onClick={removeDuplicates}>Remove Duplicates</button>
        <button type="button" className="tab-btn" onClick={trimSpaces}>Trim Spaces</button>
        <button type="button" className="tab-btn" onClick={addSumRow}>+ Total Row</button>
      </div>

      {/* Sort & Find/Replace */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center', marginBottom: '12px' }}>
        <select value={sortCol} onChange={(e) => setSortCol(Number(e.target.value))} style={{ width: 'auto', padding: '6px 10px', fontSize: '13px' }}>
          {Array.from({ length: colCount }, (_, ci) => (
            <option key={ci} value={ci}>Sort: {rows[0]?.[ci] || `Col ${ci + 1}`}</option>
          ))}
        </select>
        <button type="button" className="tab-btn" onClick={() => sortRows('asc')}>A→Z</button>
        <button type="button" className="tab-btn" onClick={() => sortRows('desc')}>Z→A</button>
        <input
          type="text"
          placeholder="Find..."
          value={findVal}
          onChange={(e) => setFindVal(e.target.value)}
          style={{ flex: '1 1 120px', padding: '6px 10px', fontSize: '13px' }}
        />
        <input
          type="text"
          placeholder="Replace with..."
          value={replaceVal}
          onChange={(e) => setReplaceVal(e.target.value)}
          style={{ flex: '1 1 120px', padding: '6px 10px', fontSize: '13px' }}
        />
        <button type="button" className="tab-btn" onClick={findAndReplace} disabled={!findVal}>Replace</button>
      </div>

      {/* Editable Grid */}
      <div style={{ overflowX: 'auto', maxHeight: '380px', border: '1px solid var(--border)', borderRadius: '8px', marginBottom: '12px' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
          <tbody>
            {rows.slice(0, 200).map((row, ri) => (
              <tr key={ri} style={{ background: ri === 0 ? 'var(--bg)' : 'var(--card)' }}>
                <td style={{ padding: '4px 6px', border: '1px solid var(--border)', color: 'var(--muted)', textAlign: 'center', width: '36px' }}>
                  {ri === 0 ? '#' : ri}
                </td>
                {Array.from({ length: colCount }, (_, ci) => (
                  <td key={ci} style={{ padding: 0, border: '1px solid var(--border)', minWidth: '100px' }}>
                    <input
                      type="text"
                      value={row[ci] ?? ''}
                      onChange={(e) => updateCell(ri, ci, e.target.value)}
                      style={{
                        border: 0,
                        borderRadius: 0,
                        padding: '6px 8px',
                        fontSize: '13px',
                        fontWeight: ri === 0 ? 600 : 400,
                        background: 'transparent',
                      }}
                    />
                  </td>
                ))}
                <td style={{ padding: '2px 4px', border: '1px solid var(--border)', width: '28px', textAlign: 'center' }}>
                  {ri > 0 && (
                    <button
                      type="button"
                      onClick={() => deleteRow(ri)}
                      title="Delete row"
                      style={{ background: 'none', border: 0, cursor: 'pointer', color: 'var(--muted)' }}
                    >
                      ✕
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {rows.length > 200 && (
        <p className="muted" style={{ fontSize: '12px', marginTop: '-6px' }}>
          Showing first 200 of {rows.length} rows in preview (all {rows.length} rows are included when exporting).
        </p>
      )}

      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        <button type="button" className="btn" onClick={exportXlsx}>Download Excel (.xlsx)</button>
        <button type="button" className="tab-btn" onClick={exportCsv}>Download CSV (.csv)</button>
      </div>

      {status && (
        <div className="result" style={{ marginTop: '10px' }}>
          <div><span>✓ {status}</span></div>
        </div>
      )}
    </div>
  );
}
