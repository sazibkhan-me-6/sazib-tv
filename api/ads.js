import fs from 'fs';

const TMP_FILE = '/tmp/sazib_tv_ads.json';
const ADMIN_CONTROL_URL = 'https://sazib-tv-admin.vercel.app/site-control.json';

const DEFAULT_AD = {
  enabled: false,
  type: 'banner', // 'banner' | 'video' | 'promo'
  title: '',
  subtitle: '',
  mediaUrl: '',
  clickUrl: '',
  ctaText: 'বিস্তারিত দেখুন',
  height: 'medium', // legacy fallback
  widthPercent: 100, // 30..100
  heightPx: 150,     // 60..420
  titleSize: 18,     // 12..42
  subtitleSize: 13,  // 10..28
  animation: 'pulse-glow', // 'none' | 'pulse-glow' | 'slide-in' | 'zoom-breathe' | 'shimmer' | 'bounce-soft' | 'marquee-text'
  transitionStyle: 'slide', // 'slide' | 'fade' | 'zoom' | 'flip'
  slideIntervalSec: 5, // 3..30
  ads: [],
  dismissible: true,
  muted: true,
  updatedAt: ''
};

let memoryAd = null;

function readTmpAd() {
  if (memoryAd) return memoryAd;
  try {
    if (fs.existsSync(TMP_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(TMP_FILE, 'utf8'));
      if (parsed && typeof parsed === 'object') {
        memoryAd = parsed;
        return parsed;
      }
    }
  } catch {}
  return null;
}

function writeTmpAd(ad) {
  memoryAd = ad;
  try {
    fs.writeFileSync(TMP_FILE, JSON.stringify(ad, null, 2), 'utf8');
  } catch {}
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Cache-Control', 'no-store, max-age=0');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method === 'POST') {
    try {
      const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
      const incoming = body.advertising || body;
      const clamp = (val, min, max, def) => {
        const n = Number(val);
        if (!Number.isFinite(n)) return def;
        return Math.max(min, Math.min(max, Math.round(n)));
      };
      const allowedAnims = ['none', 'pulse-glow', 'slide-in', 'zoom-breathe', 'shimmer', 'bounce-soft', 'marquee-text'];
      const allowedTransitions = ['slide', 'fade', 'zoom', 'flip'];
      const rawAds = Array.isArray(incoming.ads) ? incoming.ads.slice(0, 20) : [];
      const sanitizedAds = rawAds.map((item, idx) => ({
        id: String(item?.id || `ad-${Date.now()}-${idx}`).slice(0, 64),
        active: item?.active !== false,
        type: ['banner', 'video', 'promo'].includes(item?.type) ? item.type : 'banner',
        title: String(item?.title || '').slice(0, 160),
        subtitle: String(item?.subtitle || '').slice(0, 260),
        mediaUrl: String(item?.mediaUrl || '').slice(0, 350000),
        clickUrl: String(item?.clickUrl || '').slice(0, 500),
        ctaText: String(item?.ctaText || 'বিস্তারিত দেখুন').slice(0, 60)
      }));
      const ad = {
        enabled: Boolean(incoming.enabled),
        type: ['banner', 'video', 'promo'].includes(incoming.type) ? incoming.type : 'banner',
        title: String(incoming.title || '').slice(0, 160),
        subtitle: String(incoming.subtitle || '').slice(0, 260),
        mediaUrl: String(incoming.mediaUrl || '').slice(0, 350000),
        clickUrl: String(incoming.clickUrl || '').slice(0, 500),
        ctaText: String(incoming.ctaText || 'বিস্তারিত দেখুন').slice(0, 60),
        height: ['compact', 'medium', 'large'].includes(incoming.height) ? incoming.height : 'medium',
        widthPercent: clamp(incoming.widthPercent, 30, 100, 100),
        heightPx: clamp(incoming.heightPx, 60, 420, 150),
        titleSize: clamp(incoming.titleSize, 12, 42, 18),
        subtitleSize: clamp(incoming.subtitleSize, 10, 28, 13),
        animation: allowedAnims.includes(incoming.animation) ? incoming.animation : 'pulse-glow',
        transitionStyle: allowedTransitions.includes(incoming.transitionStyle) ? incoming.transitionStyle : 'slide',
        slideIntervalSec: clamp(incoming.slideIntervalSec, 3, 30, 5),
        ads: sanitizedAds,
        dismissible: incoming.dismissible !== false,
        muted: incoming.muted !== false,
        updatedAt: new Date().toISOString()
      };
      writeTmpAd(ad);
      return res.status(200).json({ ok: true, advertising: ad });
    } catch (err) {
      return res.status(400).json({ ok: false, error: err?.message || 'Invalid payload' });
    }
  }

  // GET: Return live saved ad or fall back to static site-control.json
  const saved = readTmpAd();
  if (saved) {
    return res.status(200).json({ ok: true, source: 'live-api', advertising: saved });
  }

  try {
    const r = await fetch(`${ADMIN_CONTROL_URL}?t=${Date.now()}`);
    if (r.ok) {
      const ctrl = await r.json();
      if (ctrl && ctrl.advertising) {
        return res.status(200).json({ ok: true, source: 'site-control', advertising: { ...DEFAULT_AD, ...ctrl.advertising } });
      }
    }
  } catch {}

  return res.status(200).json({ ok: true, source: 'default', advertising: DEFAULT_AD });
}
