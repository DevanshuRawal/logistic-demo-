import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;
const DATA_DIR = path.resolve(__dirname, 'data');
const INQUIRIES_FILE = path.join(DATA_DIR, 'inquiries.json');

app.use(express.json({ limit: '64kb' }));

interface DispatchInquiry {
  id: string;
  companyName: string;
  contactName: string;
  phone: string;
  email: string;
  sector: string;
  vehicleLength: string;
  payloadTons: number;
  originState: string;
  destinationState: string;
  cargoNotes: string;
  createdAt: string;
}

function readInquiries(): DispatchInquiry[] {
  try {
    if (!fs.existsSync(INQUIRIES_FILE)) {
      return [];
    }
    const raw = fs.readFileSync(INQUIRIES_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.error('Failed to read inquiries storage:', err);
    return [];
  }
}

function writeInquiry(entry: DispatchInquiry): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const existing = readInquiries();
  const next = [entry, ...existing].slice(0, 200);
  fs.writeFileSync(INQUIRIES_FILE, JSON.stringify(next, null, 2), 'utf-8');
}

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.post('/api/inquiries', (req, res) => {
  try {
    const body = req.body ?? {};
    const companyName = typeof body.companyName === 'string' ? body.companyName.trim().slice(0, 120) : '';
    const contactName = typeof body.contactName === 'string' ? body.contactName.trim().slice(0, 100) : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim().slice(0, 25) : '';
    const email = typeof body.email === 'string' ? body.email.trim().slice(0, 120) : '';
    const sector = typeof body.sector === 'string' ? body.sector.trim().slice(0, 60) : '';
    const vehicleLength = typeof body.vehicleLength === 'string' ? body.vehicleLength.trim().slice(0, 40) : '';
    const originState = typeof body.originState === 'string' ? body.originState.trim().slice(0, 60) : '';
    const destinationState = typeof body.destinationState === 'string' ? body.destinationState.trim().slice(0, 60) : '';
    const cargoNotes = typeof body.cargoNotes === 'string' ? body.cargoNotes.trim().slice(0, 500) : '';
    const payloadTons = Number(body.payloadTons);

    if (!companyName || !contactName || !phone || !email || !originState || !destinationState) {
      res.status(400).json({ error: 'Please complete all required dispatch inquiry fields.' });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      res.status(400).json({ error: 'Please provide a valid business email address.' });
      return;
    }

    const phoneDigits = phone.replace(/\D/g, '');
    if (phoneDigits.length < 10) {
      res.status(400).json({ error: 'Please provide a valid 10-digit contact number.' });
      return;
    }

    if (Number.isNaN(payloadTons) || payloadTons < 0 || payloadTons > 70) {
      res.status(400).json({ error: 'Payload weight must be between 0 and 70 tons.' });
      return;
    }

    const inquiry: DispatchInquiry = {
      id: `SFW-${Date.now().toString(36).toUpperCase()}`,
      companyName,
      contactName,
      phone,
      email,
      sector: sector || 'Manufacturing',
      vehicleLength: vehicleLength || '32ft SXL / MXL',
      payloadTons,
      originState,
      destinationState,
      cargoNotes,
      createdAt: new Date().toISOString(),
    };

    writeInquiry(inquiry);

    res.status(201).json({
      referenceId: inquiry.id,
      companyName: inquiry.companyName,
      originState: inquiry.originState,
      destinationState: inquiry.destinationState,
      vehicleLength: inquiry.vehicleLength,
      payloadTons: inquiry.payloadTons,
      createdAt: inquiry.createdAt,
    });
  } catch (error) {
    console.error('Error handling dispatch inquiry:', error);
    res.status(500).json({ error: 'Unable to record your inquiry right now. Please try again.' });
  }
});

async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
