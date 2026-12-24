import { NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), 'data');
const SALES_FILE = path.join(DATA_DIR, 'guides-sales.json');

async function readSales() {
  try {
    const raw = await fs.readFile(SALES_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const pw = searchParams.get('password') || '';
  const expected = process.env.ADMIN_PASSWORD || 'Sushil@123';
  if (pw !== expected) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const sales = await readSales();
  return NextResponse.json({ sales });
}

export async function POST(request) {
  try {
    const body = await request.json();
    const expected = process.env.ADMIN_PASSWORD || 'Sushil@123';

    // Support both Admin manual log and Razorpay payment.captured webhook
    const isRazorpayEvent = body?.event === 'payment.captured' && body?.payload?.payment?.entity;
    if (!isRazorpayEvent && body?.password !== expected) {
      return NextResponse.json({ error: 'Invalid admin password' }, { status: 401 });
    }

    const sales = await readSales();
    let entry;
    if (isRazorpayEvent) {
      const p = body.payload.payment.entity;
      entry = {
        id: p.id || `pay_${Date.now()}`,
        date: new Date().toISOString().slice(0, 10),
        guideId: p.notes?.guideId || 'unknown',
        guideTitle: p.notes?.guideTitle || p.description || 'PDF Guide',
        category: p.notes?.category || 'general',
        amount: Math.round((Number(p.amount) || 0) / 100),
        offer: p.notes?.offer || 'Razorpay',
        source: 'razorpay',
      };
    } else {
      entry = {
        id: `tx_${Date.now()}`,
        date: body.date || new Date().toISOString().slice(0, 10),
        guideId: body.guideId || 'custom',
        guideTitle: body.guideTitle || 'PDF Guide',
        category: body.category || 'instagram',
        amount: Number(body.amount) || 0,
        offer: body.offer || 'Manual',
        source: 'manual',
      };
    }

    const next = [entry, ...sales].slice(0, 2000);
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(SALES_FILE, JSON.stringify(next, null, 2), 'utf8');
    return NextResponse.json({ ok: true, entry, sales: next });
  } catch (e) {
    return NextResponse.json({ error: e.message || 'Failed to log sale' }, { status: 500 });
  }
}
