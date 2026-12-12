const PRIVATE_IP_RE = /^(localhost|127\.|10\.|192\.168\.|169\.254\.|0\.0\.0\.0|\[::1\]|172\.(1[6-9]|2\d|3[01])\.)/i;

function isSafeTarget(rawUrl) {
  try {
    const u = new URL(rawUrl);
    if (u.protocol !== 'http:' && u.protocol !== 'https:') return null;
    if (PRIVATE_IP_RE.test(u.hostname)) return null;
    return u;
  } catch {
    return null;
  }
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Range');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const rawUrl = String(req.query?.url || '').trim();
  const parsed = isSafeTarget(rawUrl);
  if (!parsed) {
    return res.status(400).json({ error: 'Invalid or disallowed stream URL' });
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);

  try {
    const upstream = await fetch(parsed.href, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });
    clearTimeout(timer);

    if (!upstream.ok) {
      return res.status(upstream.status).send(`Upstream HTTP ${upstream.status}`);
    }

    const contentType = upstream.headers.get('content-type') || '';
    const isPlaylist =
      parsed.pathname.toLowerCase().includes('.m3u') ||
      /mpegurl/i.test(contentType);

    if (isPlaylist) {
      const text = await upstream.text();
      const baseUrl = upstream.url || parsed.href;
      const proto = req.headers['x-forwarded-proto'] || 'https';
      const host = req.headers.host || 'sazib-tv.vercel.app';
      const proxyPrefix = `${proto}://${host}/api/stream?url=`;

      const rewritten = text
        .split(/\r?\n/)
        .map((line) => {
          const trimmed = line.trim();
          if (!trimmed) return line;
          if (trimmed.startsWith('#')) {
            return line.replace(/URI="([^"]+)"/g, (_m, uri) => {
              try {
                const abs = new URL(uri, baseUrl).href;
                return `URI="${proxyPrefix}${encodeURIComponent(abs)}"`;
              } catch {
                return `URI="${uri}"`;
              }
            });
          }
          try {
            const abs = new URL(trimmed, baseUrl).href;
            return `${proxyPrefix}${encodeURIComponent(abs)}`;
          } catch {
            return line;
          }
        })
        .join('\n');

      res.setHeader('Content-Type', 'application/vnd.apple.mpegurl');
      res.setHeader('Cache-Control', 'no-store, max-age=0');
      return res.status(200).send(rewritten);
    }

    const buffer = Buffer.from(await upstream.arrayBuffer());
    res.setHeader('Content-Type', contentType || 'video/mp2t');
    res.setHeader('Cache-Control', 'public, max-age=10');
    return res.status(200).send(buffer);
  } catch (err) {
    clearTimeout(timer);
    return res.status(502).json({ error: err?.message || 'Upstream stream error' });
  }
}
