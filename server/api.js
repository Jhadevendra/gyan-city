// Committee + application API. Runs inside `npm run dev` / `npm run preview` (see vite.config.ts)
// and in production through server/index.js. Data lives in server-data/ (never share or commit it).
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import multer from 'multer';

const root = fileURLToPath(new URL('..', import.meta.url));
const SESSION_MS = 8 * 60 * 60 * 1000;
const MAX_PHOTO = 5 * 1024 * 1024;
const MAX_PENDING = 500;
const PHOTO_NAME = /^[0-9a-f-]{36}\.(jpg|png|webp|gif)$/;

export function createApi() {
  const dir = process.env.DATA_DIR || path.join(root, 'server-data');
  const uploads = path.join(dir, 'uploads');
  const dbFile = path.join(dir, 'db.json');
  const passwordFile = path.join(dir, 'admin-password.txt');
  fs.mkdirSync(uploads, { recursive: true });

  const seed = JSON.parse(fs.readFileSync(path.join(root, 'src/data/committee.json'), 'utf8'));
  const groups = seed.map((g) => g.group);

  const save = (db) => {
    fs.writeFileSync(`${dbFile}.tmp`, JSON.stringify(db, null, 2));
    fs.renameSync(`${dbFile}.tmp`, dbFile);
  };
  const content = JSON.parse(fs.readFileSync(path.join(root, 'src/data/content.json'), 'utf8'));
  const COLLECTIONS = ['speakers', 'sessions', 'sponsors'];
  if (!fs.existsSync(dbFile)) {
    const members = seed.flatMap((g) => g.members.map((m, order) => ({
      id: crypto.randomUUID(), group: g.group, order, name: m.name, title: '', org: m.org, brief: '',
      expertise: [], website: '', linkedin: '', github: '', scholar: '', photo: '', visible: true,
    })));
    save({ members, applications: [] });
  }
  const load = () => JSON.parse(fs.readFileSync(dbFile, 'utf8'));

  // Adds sections that an older data file does not have yet; existing data is left as it is.
  const current = load();
  const missing = [...COLLECTIONS, 'registrations'].filter((key) => !current[key]);
  if (missing.length) {
    missing.forEach((key) => {
      current[key] = (content[key] || []).map((item, order) => ({ id: crypto.randomUUID(), order, visible: true, ...item }));
    });
    save(current);
  }

  if (!process.env.ADMIN_PASSWORD && !fs.existsSync(passwordFile)) {
    fs.writeFileSync(passwordFile, `${crypto.randomBytes(12).toString('base64url')}\n`, { mode: 0o600 });
  }
  const password = () => process.env.ADMIN_PASSWORD || fs.readFileSync(passwordFile, 'utf8').trim();
  console.log(`\n  Admin panel: open /admin. Password: ${process.env.ADMIN_PASSWORD ? 'the ADMIN_PASSWORD variable' : passwordFile}\n`);

  // ---------- helpers ----------
  const fail = (status, message) => Object.assign(new Error(message), { status });
  const text = (value, label, max, required = false) => {
    const v = typeof value === 'string' ? value.trim() : '';
    if (required && !v) throw fail(400, `${label} is required.`);
    if (v.length > max) throw fail(400, `${label} is too long (maximum ${max} characters).`);
    return v;
  };
  const link = (value, label) => {
    const v = text(value, label, 300);
    if (v && !/^https?:\/\/[^\s]+$/i.test(v)) throw fail(400, `${label} must start with http:// or https://`);
    return v;
  };
  const list = (value) => {
    let v = value;
    if (typeof v === 'string') { try { v = JSON.parse(v); } catch { v = [v]; } }
    return Array.isArray(v) ? v.slice(0, 15).map((x) => text(x, 'Expertise', 120)).filter(Boolean) : [];
  };
  const profile = (body) => ({
    expertise: list(body.expertise),
    website: link(body.website, 'Website'), linkedin: link(body.linkedin, 'LinkedIn'),
    github: link(body.github, 'GitHub'), scholar: link(body.scholar, 'Google Scholar'),
  });

  // The file type is read from the bytes, not from the name the browser sends.
  const imageType = (b) => {
    if (b.length > 12 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return 'jpg';
    if (b.length > 12 && b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return 'png';
    if (b.length > 12 && b.toString('latin1', 0, 4) === 'RIFF' && b.toString('latin1', 8, 12) === 'WEBP') return 'webp';
    if (b.length > 12 && /^GIF8[79]a/.test(b.toString('latin1', 0, 6))) return 'gif';
    return null;
  };
  const storePhoto = (file) => {
    const ext = imageType(file.buffer);
    if (!ext) throw fail(400, 'The photo must be a JPG, PNG, WebP or GIF image.');
    const name = `${crypto.randomUUID()}.${ext}`;
    fs.writeFileSync(path.join(uploads, name), file.buffer);
    return name;
  };
  const dropUnusedPhoto = (db, name) => {
    if (name && ![...db.members, ...db.applications, ...db.speakers, ...db.sponsors].some((x) => x.photo === name)) fs.rmSync(path.join(uploads, name), { force: true });
  };
  const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: MAX_PHOTO, files: 1, fields: 30, fieldSize: 20_000 } }).single('photo');

  const hits = new Map();
  const limit = (name, max, ms) => (req, _res, next) => {
    const key = `${name}:${req.ip || req.socket.remoteAddress}`;
    const now = Date.now();
    const recent = (hits.get(key) || []).filter((t) => now - t < ms);
    if (recent.length >= max) return next(fail(429, 'Too many attempts. Please try again later.'));
    hits.set(key, [...recent, now]);
    next();
  };

  const sessions = new Map();
  const token = (req) => /(?:^|;\s*)icgcet_admin=([\w-]+)/.exec(req.headers.cookie || '')?.[1];
  const signedIn = (req) => (sessions.get(token(req))?.expires || 0) > Date.now();
  const cookie = (req, value, maxAge) => {
    const secure = req.secure || req.headers['x-forwarded-proto'] === 'https' ? '; Secure' : '';
    return `icgcet_admin=${value}; Path=/api; HttpOnly; SameSite=Strict; Max-Age=${maxAge}${secure}`;
  };
  const sameSite = (req, _res, next) => (req.method === 'GET' || req.headers['x-requested-with'] === 'icgcet' ? next() : next(fail(403, 'Request blocked.')));
  const admin = (req, _res, next) => (signedIn(req) ? next() : next(fail(401, 'Please sign in.')));

  const publicMember = ({ visible, ...m }) => m;
  const sorted = (members) => [...members].sort((a, b) => groups.indexOf(a.group) - groups.indexOf(b.group) || a.order - b.order);
  const nextOrder = (db, group) => Math.max(-1, ...db.members.filter((m) => m.group === group).map((m) => m.order)) + 1;
  const groupOf = (value) => { if (!groups.includes(value)) throw fail(400, 'Unknown committee.'); return value; };
  const find = (items, id) => { const item = items.find((x) => x.id === id); if (!item) throw fail(404, 'Not found.'); return item; };

  // ---------- routes ----------
  const app = express();
  app.disable('x-powered-by');
  if (process.env.TRUST_PROXY) app.set('trust proxy', 1);
  const api = express.Router();
  api.use((_req, res, next) => { res.set({ 'X-Content-Type-Options': 'nosniff', 'Cache-Control': 'no-store' }); next(); });
  api.use(express.json({ limit: '100kb' }));

  api.get('/committee', (_req, res) => {
    res.json({ groups, members: sorted(load().members.filter((m) => m.visible)).map(publicMember) });
  });

  const byOrder = (items) => [...items].sort((a, b) => a.order - b.order);
  api.get('/content', (_req, res) => {
    const db = load();
    res.json(Object.fromEntries(COLLECTIONS.map((key) => [key, byOrder(db[key].filter((x) => x.visible))])));
  });

  api.post('/registrations', limit('register', 20, 60 * 60 * 1000), (req, res) => {
    const b = req.body || {};
    if (b.company) return res.status(201).json({ ok: true }); // honeypot
    const email = text(b.email, 'Email', 200, true);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw fail(400, 'Enter a valid email address.');
    if (!['Author', 'Listener', 'Presenter'].includes(b.category)) throw fail(400, 'Choose a registration category.');
    const registration = {
      id: crypto.randomUUID(), createdAt: new Date().toISOString(), status: 'pending', email, category: b.category,
      name: text(b.name, 'Full name', 120, true), affiliation: text(b.affiliation, 'Affiliation', 200, true),
      country: text(b.country, 'Country', 80, true), paperId: text(b.paperId, 'Paper ID', 60), message: text(b.message, 'Message', 1500),
    };
    const db = load();
    if (db.registrations.filter((r) => r.status === 'pending').length >= 2000) throw fail(503, 'Registration is temporarily closed. Please email the organisers.');
    if (db.registrations.some((r) => r.status === 'pending' && r.email.toLowerCase() === email.toLowerCase())) throw fail(409, 'A request with this email is already waiting for review.');
    db.registrations.push(registration);
    save(db);
    res.status(201).json({ ok: true });
  });

  // A photo is public only while a visible member uses it; applicants' photos need the admin.
  api.get('/photos/:name', (req, res, next) => {
    const { name } = req.params;
    if (!PHOTO_NAME.test(name) || (!signedIn(req) && !(() => { const db = load(); return [...db.members, ...db.speakers, ...db.sponsors].some((m) => m.visible && m.photo === name); })())) return next(fail(404, 'Not found.'));
    res.sendFile(name, { root: uploads, dotfiles: 'allow' }, (err) => err && next(fail(404, 'Not found.')));
  });

  api.post('/applications', limit('apply', 20, 60 * 60 * 1000), upload, (req, res) => {
    const b = req.body || {};
    if (b.company) return res.status(201).json({ ok: true }); // honeypot: only bots fill this
    const email = text(b.email, 'Email', 200, true);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw fail(400, 'Enter a valid email address.');
    const application = {
      id: crypto.randomUUID(), createdAt: new Date().toISOString(), status: 'pending', memberId: '',
      name: text(b.name, 'Full name', 120, true), email,
      affiliation: text(b.affiliation, 'Affiliation', 200, true), title: text(b.title, 'Title / role', 120, true),
      experience: text(b.experience, 'Reviewing experience', 3000, true),
      publications: text(b.publications, 'Publications', 2000),
      motivation: text(b.motivation, 'Motivation', 3000, true),
      ...profile(b),
    };
    if (!application.expertise.length) throw fail(400, 'Select at least one area of expertise.');
    if (b.consent !== 'yes') throw fail(400, 'Please confirm the headshot statement.');
    if (!req.file) throw fail(400, 'A profile headshot is required.');
    const db = load();
    if (db.applications.filter((a) => a.status === 'pending').length >= MAX_PENDING) throw fail(503, 'Applications are temporarily closed. Please email the chair.');
    if (db.applications.some((a) => a.status === 'pending' && a.email.toLowerCase() === email.toLowerCase())) throw fail(409, 'An application with this email is already waiting for review.');
    application.photo = storePhoto(req.file);
    db.applications.push(application);
    save(db);
    res.status(201).json({ ok: true });
  });

  const adm = express.Router();
  adm.use(sameSite);
  adm.post('/login', limit('login', 10, 15 * 60 * 1000), (req, res) => {
    const name = text(req.body?.name, 'Your name', 60, true);
    const hash = (s) => crypto.createHash('sha256').update(String(s)).digest();
    if (!crypto.timingSafeEqual(hash(req.body?.password ?? ''), hash(password()))) throw fail(401, 'Wrong password.');
    const value = crypto.randomBytes(32).toString('base64url');
    sessions.set(value, { name, expires: Date.now() + SESSION_MS });
    res.set('Set-Cookie', cookie(req, value, SESSION_MS / 1000)).json({ ok: true });
  });
  adm.use(admin);
  adm.post('/logout', (req, res) => { sessions.delete(token(req)); res.set('Set-Cookie', cookie(req, '', 0)).json({ ok: true }); });
  adm.get('/data', (req, res) => {
    const db = load();
    res.json({
      adminName: sessions.get(token(req)).name,
      groups, members: sorted(db.members), applications: [...db.applications].reverse(), registrations: [...db.registrations].reverse(),
      ...Object.fromEntries(COLLECTIONS.map((key) => [key, byOrder(db[key])])),
    });
  });

  adm.post('/applications/:id/approve', (req, res) => {
    const db = load();
    const a = find(db.applications, req.params.id);
    const group = groupOf(req.body.group);
    const details = { group, name: a.name, title: a.title, org: a.affiliation, brief: text(req.body.brief, 'Brief', 400), photo: a.photo, visible: true };
    let member = db.members.find((m) => m.id === a.memberId);
    if (member) Object.assign(member, details, member.group === group ? {} : { order: nextOrder(db, group) });
    else {
      member = { id: crypto.randomUUID(), order: nextOrder(db, group), ...details, expertise: a.expertise, website: a.website, linkedin: a.linkedin, github: a.github, scholar: a.scholar };
      db.members.push(member);
    }
    Object.assign(a, { status: 'approved', memberId: member.id });
    save(db);
    res.json({ ok: true });
  });

  adm.post('/applications/:id/reject', (req, res) => {
    const db = load();
    const a = find(db.applications, req.params.id);
    db.members = db.members.filter((m) => m.id !== a.memberId);
    Object.assign(a, { status: 'rejected', memberId: '' });
    save(db);
    res.json({ ok: true });
  });

  adm.delete('/applications/:id', (req, res) => {
    const db = load();
    const a = find(db.applications, req.params.id);
    const member = db.members.find((m) => m.id === a.memberId);
    db.applications = db.applications.filter((x) => x !== a);
    db.members = db.members.filter((m) => m !== member);
    save(db);
    dropUnusedPhoto(db, a.photo);
    if (member) dropUnusedPhoto(db, member.photo);
    res.json({ ok: true });
  });

  const memberDetails = (b) => ({
    group: groupOf(b.group), name: text(b.name, 'Name', 120, true), title: text(b.title, 'Title', 120),
    org: text(b.org, 'Affiliation', 250, true), brief: text(b.brief, 'Brief', 400),
    visible: b.visible !== 'false' && b.visible !== false, ...profile(b),
  });
  adm.post('/members', upload, (req, res) => {
    const db = load();
    const details = memberDetails(req.body);
    db.members.push({ id: crypto.randomUUID(), order: nextOrder(db, details.group), ...details, photo: req.file ? storePhoto(req.file) : '' });
    save(db);
    res.status(201).json({ ok: true });
  });
  adm.put('/members/:id', upload, (req, res) => {
    const db = load();
    const member = find(db.members, req.params.id);
    const details = memberDetails(req.body);
    const old = member.photo;
    const order = member.group === details.group ? member.order : nextOrder(db, details.group);
    Object.assign(member, details, { order });
    if (req.file) member.photo = storePhoto(req.file);
    else if (req.body.removePhoto === 'true') member.photo = '';
    save(db);
    if (old !== member.photo) dropUnusedPhoto(db, old);
    res.json({ ok: true });
  });
  adm.delete('/members/:id', (req, res) => {
    const db = load();
    const member = find(db.members, req.params.id);
    db.members = db.members.filter((m) => m !== member);
    db.applications.filter((a) => a.memberId === member.id).forEach((a) => Object.assign(a, { status: 'rejected', memberId: '' }));
    save(db);
    dropUnusedPhoto(db, member.photo);
    res.json({ ok: true });
  });
  adm.post('/reorder', (req, res) => {
    const db = load();
    const ids = Array.isArray(req.body.ids) ? req.body.ids : [];
    const group = groupOf(req.body.group);
    db.members.filter((m) => m.group === group).forEach((m) => { const i = ids.indexOf(m.id); if (i >= 0) m.order = i; });
    save(db);
    res.json({ ok: true });
  });

  adm.post('/registrations/:id/status', (req, res) => {
    const db = load();
    const r = find(db.registrations, req.params.id);
    if (!['pending', 'approved', 'rejected'].includes(req.body.status)) throw fail(400, 'Unknown status.');
    r.status = req.body.status;
    save(db);
    res.json({ ok: true });
  });
  adm.delete('/registrations/:id', (req, res) => {
    const db = load();
    const r = find(db.registrations, req.params.id);
    db.registrations = db.registrations.filter((x) => x !== r);
    save(db);
    res.json({ ok: true });
  });

  // Speakers, sessions and sponsors share the same add / edit / remove / reorder routes.
  const shown = (b) => b.visible !== 'false' && b.visible !== false;
  const oneOf = (value, options, label) => { if (!options.includes(value)) throw fail(400, `Unknown ${label}.`); return value; };
  const shapes = {
    speakers: (b) => ({ name: text(b.name, 'Name', 120, true), org: text(b.org, 'Affiliation', 250, true), brief: text(b.brief, 'Brief', 400), url: link(b.url, 'Profile link'), visible: shown(b) }),
    sessions: (b) => ({
      day: oneOf(b.day, ['d1', 'd2'], 'day'), slot: text(b.slot, 'Time', 60, true), type: oneOf(b.type, ['Networking', 'Session', 'Keynote', 'Break', 'Lunch'], 'type'),
      title: text(b.title, 'Title', 160, true), detail: text(b.detail, 'Details', 400), visible: shown(b),
    }),
    sponsors: (b) => ({ name: text(b.name, 'Name', 160, true), url: link(b.url, 'Website'), visible: shown(b) }),
  };
  COLLECTIONS.forEach((key) => {
    adm.post(`/${key}`, upload, (req, res) => {
      const db = load();
      const details = shapes[key](req.body);
      const order = Math.max(-1, ...db[key].map((x) => x.order)) + 1;
      db[key].push({ id: crypto.randomUUID(), order, ...details, photo: req.file ? storePhoto(req.file) : '' });
      save(db);
      res.status(201).json({ ok: true });
    });
    adm.put(`/${key}/:id`, upload, (req, res) => {
      const db = load();
      const item = find(db[key], req.params.id);
      const details = shapes[key](req.body);
      const old = item.photo;
      Object.assign(item, details);
      if (req.file) item.photo = storePhoto(req.file);
      else if (req.body.removePhoto === 'true') item.photo = '';
      save(db);
      if (old !== item.photo) dropUnusedPhoto(db, old);
      res.json({ ok: true });
    });
    adm.delete(`/${key}/:id`, (req, res) => {
      const db = load();
      const item = find(db[key], req.params.id);
      db[key] = db[key].filter((x) => x !== item);
      save(db);
      dropUnusedPhoto(db, item.photo);
      res.json({ ok: true });
    });
    adm.post(`/reorder/${key}`, (req, res) => {
      const db = load();
      const ids = Array.isArray(req.body.ids) ? req.body.ids : [];
      // Only the listed items swap places, so one day's sessions can be reordered on their own.
      const moving = db[key].filter((x) => ids.includes(x.id));
      const slots = moving.map((x) => x.order).sort((a, b) => a - b);
      moving.forEach((x) => { x.order = slots[ids.indexOf(x.id)]; });
      save(db);
      res.json({ ok: true });
    });
  });

  api.use('/admin', adm);
  api.use((_req, _res, next) => next(fail(404, 'Not found.')));
  app.use('/api', api);
  app.use('/api', (err, _req, res, _next) => {
    const status = err instanceof multer.MulterError ? 400 : err.status || 500;
    if (status === 500) console.error(err);
    const message = err.code === 'LIMIT_FILE_SIZE' ? 'The photo must be 5 MB or smaller.' : status === 500 ? 'Something went wrong on the server.' : err.message;
    res.status(status).json({ error: message });
  });
  return app;
}
