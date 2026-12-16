import fs from 'fs';

const TMP_FILE = '/tmp/sazib_registered_customers.json';
const TMP_DELETED_FILE = '/tmp/sazib_deleted_customers.json';
if (!globalThis.__SAZIB_CUSTOMERS) globalThis.__SAZIB_CUSTOMERS = [];
if (!globalThis.__SAZIB_DELETED) globalThis.__SAZIB_DELETED = [];

function loadDeleted() {
  const set = new Set(globalThis.__SAZIB_DELETED || []);
  try {
    if (fs.existsSync(TMP_DELETED_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(TMP_DELETED_FILE, 'utf8'));
      if (Array.isArray(parsed)) parsed.forEach(x => set.add(x));
    }
  } catch {}
  return set;
}

function saveDeleted(set) {
  const arr = Array.from(set);
  globalThis.__SAZIB_DELETED = arr;
  try { fs.writeFileSync(TMP_DELETED_FILE, JSON.stringify(arr), 'utf8'); } catch {}
}

function loadCustomers() {
  const deleted = loadDeleted();
  const map = new Map();
  const add = (c) => {
    if (!c || !c.id) return;
    if (deleted.has(c.id) || (c.phone && deleted.has(String(c.phone).toLowerCase()))) return;
    map.set(c.id, c);
  };
  for (const c of globalThis.__SAZIB_CUSTOMERS) add(c);
  try {
    if (fs.existsSync(TMP_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(TMP_FILE, 'utf8'));
      if (Array.isArray(parsed)) parsed.forEach(add);
    }
  } catch {}
  return Array.from(map.values());
}

function saveCustomersList(list) {
  globalThis.__SAZIB_CUSTOMERS = list;
  try { fs.writeFileSync(TMP_FILE, JSON.stringify(list, null, 2), 'utf8'); } catch {}
}

async function getGoogleSheetWebhook() {
  if (process.env.GOOGLE_SHEET_WEBHOOK_URL) return process.env.GOOGLE_SHEET_WEBHOOK_URL;
  try {
    const r = await fetch(`https://sazib-tv-admin.vercel.app/site-control.json?t=${Date.now()}`, { cache: 'no-store' });
    if (r.ok) {
      const d = await r.json();
      if (d && d.googleScriptUrl) return d.googleScriptUrl;
    }
  } catch {}
  return '';
}

async function syncCustomerToAdminGitHub(customer) {
  const token = process.env.GITHUB_TOKEN;
  if (!token) return false;
  try {
    const repo = process.env.ADMIN_GITHUB_REPO || 'sazibkhan-me-6/sazib-tv-admin';
    const apiUrl = `https://api.github.com/repos/${repo}/contents/public/customers.json`;
    const headers = {
      'Authorization': `Bearer ${token}`,
      'Accept': 'application/vnd.github+json',
      'Content-Type': 'application/json',
      'User-Agent': 'sazib-tv-sync'
    };
    const getRes = await fetch(apiUrl, { headers });
    if (!getRes.ok) return false;
    const fileMeta = await getRes.json();
    const existing = JSON.parse(Buffer.from(fileMeta.content, 'base64').toString('utf8'));
    if (!Array.isArray(existing)) return false;

    const already = existing.some(
      c => c.id === customer.id || (customer.phone && c.phone === customer.phone) || (customer.email && c.email === customer.email)
    );
    if (!already) {
      existing.unshift(customer);
      const updatedB64 = Buffer.from(JSON.stringify(existing, null, 2), 'utf8').toString('base64');
      const putRes = await fetch(apiUrl, {
        method: 'PUT',
        headers,
        body: JSON.stringify({
          message: `feat(customer): auto-register ${customer.name} (${customer.phone})`,
          content: updatedB64,
          sha: fileMeta.sha,
          branch: 'main'
        })
      });
      return putRes.ok;
    }
    return true;
  } catch {
    return false;
  }
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');

  if (req.method === 'OPTIONS') return res.status(204).end();

  // GET: Return all active registered customers (or { customers, deleted } when ?meta=1)
  if (req.method === 'GET') {
    const list = loadCustomers();
    if (req.url && req.url.includes('meta=1')) {
      return res.status(200).json({ customers: list, deleted: Array.from(loadDeleted()) });
    }
    return res.status(200).json(list);
  }

  // POST: Handle Admin remove/sync OR new customer registration
  if (req.method === 'POST') {
    try {
      const body = req.body || {};

      // Admin action: Remove a deleted customer immediately
      if (body.action === 'remove') {
        const deleted = loadDeleted();
        if (body.id) deleted.add(body.id);
        if (body.phone) deleted.add(String(body.phone).toLowerCase());
        if (body.email) deleted.add(String(body.email).toLowerCase());
        saveDeleted(deleted);
        const remaining = loadCustomers().filter(c =>
          c.id !== body.id &&
          (!body.phone || String(c.phone).toLowerCase() !== String(body.phone).toLowerCase()) &&
          (!body.email || String(c.email).toLowerCase() !== String(body.email).toLowerCase())
        );
        saveCustomersList(remaining);
        return res.status(200).json({ success: true, count: remaining.length });
      }

      // Admin action: Sync full customer list from Admin Panel
      if (body.action === 'sync' && Array.isArray(body.customers)) {
        saveCustomersList(body.customers);
        return res.status(200).json({ success: true, count: body.customers.length });
      }

      // New Customer Signup Registration (Web, Android App, or PC Software)
      const { id, name, email, phone, address, nid, activationCode, platform } = body;
      if (!email || !phone || !activationCode) {
        return res.status(400).json({ error: 'Missing required fields' });
      }

      const rawPlatform = String(platform || '').toLowerCase();
      const sourceLabel = rawPlatform === 'android'
        ? 'Android App'
        : rawPlatform === 'pc'
          ? 'PC Software'
          : 'Web (sazib-tv.vercel.app)';

      // Remove from deleted set if re-registering
      const deleted = loadDeleted();
      deleted.delete(id);
      deleted.delete(String(phone).toLowerCase());
      deleted.delete(String(email).toLowerCase());
      saveDeleted(deleted);

      const expiresDate = new Date();
      expiresDate.setDate(expiresDate.getDate() + 30);

      const customerRecord = {
        id: id || `cust-${Date.now()}`,
        name: (name || 'New Subscriber').trim(),
        phone: String(phone).trim(),
        email: String(email).trim().toLowerCase(),
        address: (address || '').trim(),
        nid: String(nid || '').trim(),
        code: String(activationCode).trim().toUpperCase(),
        token: `tok_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        plan: 'Free',
        allowedCategories: ['all'],
        status: 'active',
        expiresAt: expiresDate.toISOString().split('T')[0],
        deviceLimit: 2,
        activeDevices: 1,
        platform: sourceLabel,
        createdAt: new Date().toISOString().split('T')[0],
        notes: `Signed up via ${sourceLabel}`
      };

      const list = loadCustomers();
      const exists = list.some(c => c.id === customerRecord.id || c.phone === customerRecord.phone || c.email === customerRecord.email);
      if (!exists) {
        list.unshift(customerRecord);
        saveCustomersList(list);
      }

      // Forward to Google Sheet Web App (merge existing sheet + admin list so cold containers never wipe data)
      const gsWebhook = await getGoogleSheetWebhook();
      if (gsWebhook) {
        try {
          const [gsExisting, adminExisting] = await Promise.all([
            fetch(`${gsWebhook}?t=${Date.now()}`, { cache: 'no-store' }).then(r => (r.ok ? r.json() : [])).catch(() => []),
            fetch(`https://sazib-tv-admin.vercel.app/customers.json?t=${Date.now()}`, { cache: 'no-store' }).then(r => (r.ok ? r.json() : [])).catch(() => [])
          ]);
          const mergedMap = new Map();
          const addMerged = (item) => {
            if (!item || (!item.phone && !item.email && !item.id)) return;
            const key = String(item.phone || item.email || item.id).toLowerCase();
            if (!mergedMap.has(key)) mergedMap.set(key, item);
          };
          addMerged(customerRecord);
          for (const c of list) addMerged(c);
          if (Array.isArray(gsExisting)) for (const c of gsExisting) addMerged(c);
          if (Array.isArray(adminExisting)) for (const c of adminExisting) addMerged(c);
          const mergedList = Array.from(mergedMap.values());
          await fetch(gsWebhook, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ customers: mergedList })
          });
        } catch {}
      }

      // Permanently sync to Admin GitHub repo if GITHUB_TOKEN env var is set
      const adminSynced = await syncCustomerToAdminGitHub(customerRecord);

      // Optional real Email delivery (Resend)
      let emailDispatched = false;
      if (process.env.RESEND_API_KEY) {
        try {
          const emailRes = await fetch('https://api.resend.com/emails', {
            method: 'POST',
            headers: {
              'Authorization': `Bearer ${process.env.RESEND_API_KEY}`,
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({
              from: process.env.EMAIL_FROM || 'Sazib TV <onboarding@resend.dev>',
              to: [email],
              subject: `Your Sazib TV Activation Code: ${activationCode}`,
              html: `<div style="font-family:sans-serif;max-width:520px;margin:auto;padding:24px;background:#0f172a;color:#f8fafc;border-radius:14px;"><h2 style="color:#e50914;">SAZIB TV - Activation Code</h2><p>Hello <strong>${name || 'Subscriber'}</strong>,</p><div style="background:#1e293b;padding:16px;border-radius:10px;text-align:center;font-size:26px;font-weight:800;letter-spacing:3px;color:#38bdf8;margin:16px 0;">${activationCode}</div><p>Phone: ${phone} | Address: ${address || 'N/A'}</p></div>`
            })
          });
          emailDispatched = emailRes.ok;
        } catch {}
      }

      // Optional real SMS delivery
      let smsDispatched = false;
      if (process.env.SMS_API_URL && process.env.SMS_API_KEY) {
        try {
          const smsUrl = new URL(process.env.SMS_API_URL);
          smsUrl.searchParams.set('api_key', process.env.SMS_API_KEY);
          if (process.env.SMS_SENDER_ID) smsUrl.searchParams.set('senderid', process.env.SMS_SENDER_ID);
          smsUrl.searchParams.set('number', phone);
          smsUrl.searchParams.set('message', `Sazib TV: Your Activation Code is ${activationCode}. Login at sazib-tv.vercel.app`);
          const smsRes = await fetch(smsUrl.toString());
          smsDispatched = smsRes.ok;
        } catch {}
      }

      return res.status(200).json({
        success: true,
        activationCode,
        emailDispatched,
        smsDispatched,
        adminSynced,
        customer: customerRecord
      });
    } catch (err) {
      return res.status(500).json({ error: err.message || 'Server error' });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
