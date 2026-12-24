import { NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';
import { GUIDES } from '@/lib/guides';

const DATA_DIR = path.join(process.cwd(), 'data');
const DATA_FILE = path.join(DATA_DIR, 'guides-config.json');

const DEFAULT_CONFIG = {
  activeOffer: 'christmas',
  offers: [
    { id: 'none', name: 'No Offer (Regular Price)', badge: '', bannerEn: '', bannerHi: '' },
    {
      id: 'christmas',
      name: 'Christmas Offer',
      badge: '🎄 Christmas Sale',
      bannerEn: '🎄 Christmas Special Offer — Up to 80% OFF on all PDF Guides!',
      bannerHi: '🎄 क्रिसमस स्पेशल ऑफर — सभी PDF गाइड्स पर 80% तक की छूट!',
    },
    {
      id: 'newyear',
      name: 'New Year Offer',
      badge: '🎉 New Year Deal',
      bannerEn: '🎉 New Year Offer — Start 2027 with Creator & Earning Guides!',
      bannerHi: '🎉 न्यू ईयर ऑफर — क्रिएटर और अर्निंग गाइड्स पर भारी छूट!',
    },
    {
      id: 'flash',
      name: 'Flash Sale',
      badge: '⚡ Flash Sale',
      bannerEn: '⚡ Limited-Time Flash Sale — Instant UPI Download!',
      bannerHi: '⚡ लिमिटेड-टाइम फ्लैश सेल — तुरंत UPI डाउनलोड!',
    },
  ],
  overrides: {},
};

async function readConfig() {
  try {
    const raw = await fs.readFile(DATA_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return {
      activeOffer: parsed.activeOffer ?? DEFAULT_CONFIG.activeOffer,
      offers: Array.isArray(parsed.offers) && parsed.offers.length ? parsed.offers : DEFAULT_CONFIG.offers,
      overrides: parsed.overrides && typeof parsed.overrides === 'object' ? parsed.overrides : {},
    };
  } catch {
    return DEFAULT_CONFIG;
  }
}

export async function GET() {
  const cfg = await readConfig();
  const guides = GUIDES.map((g) => {
    const ov = cfg.overrides[g.id] || {};
    const mrp = Number(ov.mrp) > 0 ? Number(ov.mrp) : g.price * 3;
    const price = Number(ov.price) > 0 ? Number(ov.price) : g.price;
    const paymentUrl = typeof ov.paymentUrl === 'string' && ov.paymentUrl.trim() ? ov.paymentUrl.trim() : g.paymentUrl;
    return {
      ...g,
      mrp,
      price,
      paymentUrl,
    };
  });
  return NextResponse.json({
    activeOffer: cfg.activeOffer,
    offers: cfg.offers,
    guides,
  });
}

export async function POST(request) {
  try {
    const body = await request.json();
    const expected = process.env.ADMIN_PASSWORD || 'tooldesk-admin';
    if (!body?.password || body.password !== expected) {
      return NextResponse.json({ error: 'Invalid admin password' }, { status: 401 });
    }

    const cfg = await readConfig();
    const next = {
      activeOffer: typeof body.activeOffer === 'string' ? body.activeOffer : cfg.activeOffer,
      offers: Array.isArray(body.offers) ? body.offers : cfg.offers,
      overrides: body.overrides && typeof body.overrides === 'object' ? body.overrides : cfg.overrides,
    };

    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(DATA_FILE, JSON.stringify(next, null, 2), 'utf8');
    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ error: e.message || 'Failed to save config' }, { status: 500 });
  }
}
