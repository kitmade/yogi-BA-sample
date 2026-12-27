import express from 'express';
import { rateLimit } from 'express-rate-limit';
import { validateContact } from './validate.js';

export function createApp(store) {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1); // the host (Render, Replit) sits behind a proxy

  const limiter = rateLimit({
    windowMs: 10 * 60 * 1000,
    limit: 10,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: { error: 'Too many submissions. Please try again in a few minutes.' },
  });

  app.post('/api/contact', limiter, express.json({ limit: '10kb' }), async (req, res) => {
    // Honeypot: people never see this field, many bots fill it in.
    if (req.body?.website) return res.status(201).json({ ok: true });

    const { data, errors, valid } = validateContact(req.body);
    if (!valid) return res.status(400).json({ errors });

    try {
      await store.save(data);
      res.status(201).json({ ok: true });
    } catch (err) {
      console.error('Could not save submission:', err.message);
      res.status(500).json({ error: 'Something went wrong. Please try again.' });
    }
  });

  app.use('/api', (req, res) => res.status(404).json({ error: 'Not found' }));

  app.use('/api', (err, req, res, next) => {
    res.status(err.status || 500).json({ error: 'Invalid request.' });
  });

  return app;
}
