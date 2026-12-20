import express from 'express';
import path from 'path';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import morgan from 'morgan';
import mongoose from 'mongoose';
import { connectDB } from './config/db';
import { env } from './config/env';
import authRoutes from './routes/authRoutes';
import leadRoutes from './routes/leadRoutes';
import { metaAdminRouter, metaWebhookRouter } from './routes/metaRoutes';
import cmsRoutes from './routes/cmsRoutes';
import publicRoutes from './routes/publicRoutes';
import analyticsRoutes from './routes/analyticsRoutes';
import { errorHandler, notFoundHandler } from './middlewares/errorMiddleware';
import { RawBodyRequest } from './middlewares/metaSignatureMiddleware';
import { ensureSeeded } from './services/seedService';
import { formatIST } from './utils/istTime';

const app = express();

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  })
);
app.use(
  cors({
    origin: [env.frontendUrl, 'http://localhost:3000', 'http://127.0.0.1:3000'],
    credentials: true,
  })
);
app.use(cookieParser());
app.use(morgan('dev'));
app.use('/uploads', express.static(path.resolve(process.cwd(), 'uploads')));

// Preserve rawBody for Meta X-Hub-Signature-256 HMAC verification
app.use(
  express.json({
    limit: '8mb',
    verify: (req, _res, buf) => {
      (req as RawBodyRequest).rawBody = buf;
    },
  })
);
app.use(express.urlencoded({ extended: true }));

app.get('/api/health', (_req, res) => {
  res.json({
    success: true,
    service: 'malayali-exe-mvc-api',
    dbState: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    serverTimeIst: formatIST(new Date()),
  });
});

// Public Routes (SSR Next.js data + Lead submissions)
app.use('/api/public', publicRoutes);

// Meta Webhook Endpoint (GET verify challenge + POST leadgen payload)
app.use('/api/webhooks/meta', metaWebhookRouter);

// Admin Auth & Protected CRM / CMS / Meta Integration Routes
app.use('/api/admin/auth', authRoutes);
app.use('/api/admin/leads', leadRoutes);
app.use('/api/admin/meta', metaAdminRouter);
app.use('/api/admin/cms', cmsRoutes);
app.use('/api/admin/analytics', analyticsRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

async function bootstrap(): Promise<void> {
  await connectDB();
  await ensureSeeded();
  app.listen(env.port, () => {
    console.log(`[Malayali.exe API] Running on http://localhost:${env.port}`);
  });
}

bootstrap().catch((err) => {
  console.error('[Startup Failed]', err);
  process.exit(1);
});
