import mongoose from 'mongoose';
import { connectDB } from './config/db';
import { ensureSeeded } from './services/seedService';

async function runSeed(): Promise<void> {
  const forceRefresh = process.argv.includes('--refresh');
  await connectDB();
  await ensureSeeded(forceRefresh);
  console.log('[Seed Complete] Database is ready.');
  await mongoose.disconnect();
}

runSeed().catch((err) => {
  console.error('[Seed Failed]', err);
  process.exit(1);
});
