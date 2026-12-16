import { NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), 'data');
const DATA_FILE = path.join(DATA_DIR, 'views.json');

let store = null;
let writeTimer = null;

async function loadStore() {
  if (store) return store;
  try {
    const raw = await fs.readFile(DATA_FILE, 'utf8');
    store = JSON.parse(raw);
    if (!store || typeof store !== 'object') store = { total: 0, pages: {} };
    if (!store.pages) store.pages = {};
  } catch {
    store = { total: 0, pages: {} };
  }
  return store;
}

function scheduleSave() {
  if (writeTimer) return;
  writeTimer = setTimeout(async () => {
    writeTimer = null;
    try {
      await fs.mkdir(DATA_DIR, { recursive: true });
      await fs.writeFile(DATA_FILE, JSON.stringify(store), 'utf8');
    } catch {
      // Ignore disk write errors
    }
  }, 1500);
}

export async function POST(request) {
  try {
    const body = await request.json().catch(() => ({}));
    const rawPath = typeof body.path === 'string' ? body.path : '/';
    const cleanPath = rawPath.slice(0, 120).replace(/[^a-zA-Z0-9/_-]/g, '') || '/';

    const data = await loadStore();
    data.total = (data.total || 0) + 1;
    data.pages[cleanPath] = (data.pages[cleanPath] || 0) + 1;
    scheduleSave();

    return NextResponse.json({
      pageViews: data.pages[cleanPath],
      totalViews: data.total,
    });
  } catch {
    return NextResponse.json({ pageViews: 1, totalViews: 1 });
  }
}
