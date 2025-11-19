const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');
const bcrypt = require('bcrypt');
const session = require('express-session');
const { v4: uuidv4 } = require('uuid');

const DATA_PATH = path.join(__dirname, 'data.json');

function readData() {
  return JSON.parse(fs.readFileSync(DATA_PATH, 'utf8'));
}

function writeData(data) {
  fs.writeFileSync(DATA_PATH, JSON.stringify(data, null, 2), 'utf8');
}

const app = express();
app.use(cors({ origin: true, credentials: true }));
app.use(express.json());
app.use(session({ secret: 'dev-secret-xyz', resave: false, saveUninitialized: false, cookie: { maxAge: 24*60*60*1000 } }));

// Admin status
app.get('/api/admin/status', (req, res) => {
  res.json({ loggedIn: !!req.session?.admin });
});

// Check if password set
app.get('/api/admin/password-set', (req, res) => {
  const data = readData();
  res.json({ set: !!data.admin.passwordHash });
});

// Login (or set password if not set)
app.post('/api/admin/login', async (req, res) => {
  const { password } = req.body;
  if (!password) return res.status(400).json({ ok: false, message: 'Password required' });
  const data = readData();
  if (!data.admin.passwordHash) {
    const hash = await bcrypt.hash(password, 10);
    data.admin.passwordHash = hash;
    writeData(data);
    req.session.admin = true;
    return res.json({ ok: true });
  }
  const ok = await bcrypt.compare(password, data.admin.passwordHash);
  if (!ok) return res.status(401).json({ ok: false, message: 'Invalid password' });
  req.session.admin = true;
  res.json({ ok: true });
});

app.post('/api/admin/logout', (req, res) => {
  req.session.destroy(err => {
    res.json({ ok: true });
  });
});

// Change password (requires current password unless none set yet)
app.post('/api/admin/change-password', async (req, res) => {
  const { current, next } = req.body;
  if (!next) return res.status(400).json({ ok: false, message: 'Next password required' });
  const data = readData();
  if (!data.admin.passwordHash) {
    // no password set, allow set
    const hash = await bcrypt.hash(next, 10);
    data.admin.passwordHash = hash;
    writeData(data);
    req.session.admin = true;
    return res.json({ ok: true });
  }
  const ok = await bcrypt.compare(current || '', data.admin.passwordHash);
  if (!ok) return res.status(401).json({ ok: false, message: 'Current password incorrect' });
  const hash = await bcrypt.hash(next, 10);
  data.admin.passwordHash = hash;
  writeData(data);
  res.json({ ok: true });
});

// Keys management (admin only)
function requireAdmin(req, res, next) {
  if (req.session && req.session.admin) return next();
  return res.status(401).json({ ok: false, message: 'Unauthorized' });
}

app.get('/api/keys', requireAdmin, (req, res) => {
  const data = readData();
  res.json(data.keys);
});

app.post('/api/keys', requireAdmin, (req, res) => {
  const { permissions = {}, name } = req.body;
  const data = readData();
  const k = { key: uuidv4(), name: name || null, permissions, createdAt: new Date().toISOString() };
  data.keys.push(k);
  writeData(data);
  res.json(k);
});

app.delete('/api/keys/:key', requireAdmin, (req, res) => {
  const data = readData();
  data.keys = data.keys.filter(k => k.key !== req.params.key);
  writeData(data);
  res.json({ ok: true });
});

// Validate key for permission
app.post('/api/validate-key', (req, res) => {
  const { key, permission = 'view' } = req.body;
  if (!key) return res.json({ ok: false });
  const data = readData();
  const found = data.keys.find(k => k.key === key);
  if (!found) return res.json({ ok: false });
  res.json({ ok: !!(found.permissions && found.permissions[permission]) });
});

// Content endpoints
app.get('/api/content/:section', (req, res) => {
  const { section } = req.params;
  const key = req.query.key;
  const data = readData();
  const sectionData = data.content[section];
  if (!sectionData) return res.status(404).json({ ok: false });
  // If admin session, return full
  if (req.session && req.session.admin) return res.json({ ok: true, data: sectionData });
  // If key provided, validate
  if (key) {
    const found = data.keys.find(k => k.key === String(key));
    if (found && found.permissions && found.permissions.view) {
      return res.json({ ok: true, data: sectionData });
    }
  }
  // Otherwise return placeholder from stored content (the data already holds placeholders by default)
  return res.json({ ok: false, data: sectionData });
});

app.post('/api/content/:section', requireAdmin, (req, res) => {
  const { section } = req.params;
  const content = req.body;
  const data = readData();
  data.content[section] = content;
  writeData(data);
  res.json({ ok: true });
});

const port = process.env.PORT || 4000;
app.listen(port, () => console.log('Server running on port', port));
