import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

export const env = {
  port: Number(process.env.PORT || 5000),
  nodeEnv: process.env.NODE_ENV || 'development',
  mongoUri: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/malayaliexe',
  jwtSecret: process.env.JWT_SECRET || 'malayali_exe_dev_jwt_secret_change_in_production_2026',
  encryptionKey:
    process.env.ENCRYPTION_KEY ||
    '9c3a7e2f8b41d0a5e6c3f8a1b7d4e2901f6a8c3d5e7b9024a1c3e5f7092b4d68',
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:3000',
  revalidateSecret: process.env.REVALIDATE_SECRET || 'malayali_exe_revalidate_secret_2026',
  adminEmail: process.env.ADMIN_EMAIL || 'admin@malayaliexe.in',
  adminPassword: process.env.ADMIN_PASSWORD || 'Malayali@2026!',
  metaAppId: process.env.META_APP_ID || '',
  metaAppSecret: process.env.META_APP_SECRET || '',
  metaVerifyToken: process.env.META_VERIFY_TOKEN || 'malayali_exe_meta_verify_2026',
  metaGraphVersion: process.env.META_GRAPH_VERSION || 'v21.0',
  telegramBotToken: process.env.TELEGRAM_BOT_TOKEN || '',
  telegramChatId: process.env.TELEGRAM_CHAT_ID || '',
  whatsappNotifyUrl: process.env.WHATSAPP_NOTIFY_URL || '',
};
