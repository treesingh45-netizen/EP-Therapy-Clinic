import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateEnquiryInput } from './src/utils/clinicLogic.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const isProduction = process.env.NODE_ENV === 'production';

interface StoredEnquiry {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  treatment: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
  consentAccepted: boolean;
  submittedAt: string;
}

const enquiriesLog: StoredEnquiry[] = [];

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '100kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', clinic: 'EP Therapy Clinic', count: enquiriesLog.length });
  });

  app.post('/api/enquiries', (req, res) => {
    const body = req.body ?? {};
    const payload = {
      fullName: typeof body.fullName === 'string' ? body.fullName : '',
      email: typeof body.email === 'string' ? body.email : '',
      phone: typeof body.phone === 'string' ? body.phone : '',
      treatment: typeof body.treatment === 'string' ? body.treatment : '',
      preferredDate: typeof body.preferredDate === 'string' ? body.preferredDate : '',
      preferredTime: typeof body.preferredTime === 'string' ? body.preferredTime : '',
      message: typeof body.message === 'string' ? body.message : '',
      consentAccepted: Boolean(body.consentAccepted),
    };

    const validation = validateEnquiryInput(payload);
    if (!validation.valid) {
      return res.status(400).json({
        ok: false,
        error: 'Please check the highlighted fields before submitting your request.',
        fieldErrors: validation.errors,
      });
    }

    const referenceId = `EP-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    const record: StoredEnquiry = {
      id: referenceId,
      fullName: payload.fullName.trim(),
      email: payload.email.trim(),
      phone: payload.phone.trim(),
      treatment: payload.treatment.trim(),
      preferredDate: payload.preferredDate.trim(),
      preferredTime: payload.preferredTime.trim(),
      message: payload.message.trim(),
      consentAccepted: payload.consentAccepted,
      submittedAt: new Date().toISOString(),
    };

    enquiriesLog.push(record);

    return res.status(201).json({
      ok: true,
      referenceId,
      submittedAt: record.submittedAt,
      summary: {
        fullName: record.fullName,
        treatment: record.treatment,
        preferredDate: record.preferredDate,
        preferredTime: record.preferredTime,
      },
      notice:
        'Your appointment request has been received by EP Therapy Clinic. A member of our clinic team will contact you to confirm appointment availability.',
    });
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`EP Therapy Clinic server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
