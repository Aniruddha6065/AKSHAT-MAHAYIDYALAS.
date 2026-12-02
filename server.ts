import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';
const DATA_DIR = path.resolve(process.cwd(), 'data');
const INQUIRIES_FILE = path.join(DATA_DIR, 'inquiries.json');

interface InquiryRecord {
  id: string;
  name: string;
  phone: string;
  course: string;
  message: string;
  collegeCode: string;
  submittedAt: string;
  sheetSynced: boolean;
}

function isAllowedGoogleWebhook(rawUrl: string): URL | null {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return null;
    const allowedHosts = new Set([
      'script.google.com',
      'script.googleusercontent.com',
    ]);
    if (!allowedHosts.has(parsed.hostname.toLowerCase())) return null;
    return parsed;
  } catch {
    return null;
  }
}

async function persistInquiry(record: InquiryRecord): Promise<void> {
  await fs.promises.mkdir(DATA_DIR, { recursive: true });
  let existing: InquiryRecord[] = [];
  try {
    const raw = await fs.promises.readFile(INQUIRIES_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      existing = parsed;
    }
  } catch {
    existing = [];
  }
  existing.push(record);
  await fs.promises.writeFile(
    INQUIRIES_FILE,
    JSON.stringify(existing, null, 2),
    'utf8'
  );
}

async function sendToGoogleSheet(record: InquiryRecord): Promise<boolean> {
  const webhookEnv = process.env.GOOGLE_SHEETS_WEBHOOK_URL?.trim();
  if (!webhookEnv) return false;

  const validatedUrl = isAllowedGoogleWebhook(webhookEnv);
  if (!validatedUrl) {
    console.warn('Ignored GOOGLE_SHEETS_WEBHOOK_URL: must be an https://script.google.com URL.');
    return false;
  }

  try {
    const response = await fetch(validatedUrl.toString(), {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        id: record.id,
        name: record.name,
        phone: record.phone,
        course: record.course,
        message: record.message,
        collegeCode: record.collegeCode,
        submittedAt: record.submittedAt,
      }),
      redirect: 'follow',
      signal: AbortSignal.timeout(10000),
    });
    return response.ok;
  } catch (err) {
    console.error('Google Sheets webhook error:', err);
    return false;
  }
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '32kb' }));

  app.post('/api/inquiries', async (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown> | null;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ error: 'Invalid request body.' });
      return;
    }

    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const rawPhone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const course = typeof body.course === 'string' ? body.course.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (name.length < 2 || name.length > 100) {
      res.status(400).json({ error: 'Please enter a valid name (2–100 characters).' });
      return;
    }

    const digitsOnly = rawPhone.replace(/[^\d+]/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      res.status(400).json({ error: 'Please enter a valid 10-digit mobile number.' });
      return;
    }

    if (course.length < 2 || course.length > 120) {
      res.status(400).json({ error: 'Please select a valid course.' });
      return;
    }

    if (message.length > 1000) {
      res.status(400).json({ error: 'Message must be under 1000 characters.' });
      return;
    }

    const record: InquiryRecord = {
      id: `INQ-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
      name,
      phone: digitsOnly,
      course,
      message,
      collegeCode: 'INS2857',
      submittedAt: new Date().toISOString(),
      sheetSynced: false,
    };

    const sheetSynced = await sendToGoogleSheet(record);
    record.sheetSynced = sheetSynced;

    try {
      await persistInquiry(record);
    } catch (err) {
      console.error('Failed to persist inquiry locally:', err);
    }

    res.status(201).json({
      ok: true,
      id: record.id,
      sheetSynced,
    });
  });

  if (IS_PRODUCTION) {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AKSHAT MAHAVIDYALAY server listening on port ${PORT}`);
  });
}

startServer();
