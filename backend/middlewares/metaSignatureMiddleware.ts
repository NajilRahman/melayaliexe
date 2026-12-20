import crypto from 'crypto';
import { NextFunction, Request, Response } from 'express';
import { env } from '../config/env';
import { MetaIntegration } from '../models/MetaIntegration';
import { decryptSecret } from '../services/cryptoService';

export interface RawBodyRequest extends Request {
  rawBody?: Buffer;
  metaSignatureVerified?: boolean;
}

export async function verifyMetaSignature(
  req: RawBodyRequest,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const integration = await MetaIntegration.findOne();
    const storedSecret = integration?.encryptedAppSecret
      ? decryptSecret(integration.encryptedAppSecret)
      : '';
    const appSecret = storedSecret || env.metaAppSecret;

    const signatureHeader = req.headers['x-hub-signature-256'] as string | undefined;

    // If an App Secret is configured, strictly verify HMAC SHA-256 signature
    if (appSecret) {
      if (!signatureHeader || !signatureHeader.startsWith('sha256=') || !req.rawBody) {
        res.status(401).json({
          success: false,
          message: 'Invalid or missing X-Hub-Signature-256 header',
        });
        return;
      }

      const expected =
        'sha256=' +
        crypto.createHmac('sha256', appSecret).update(req.rawBody).digest('hex');

      const sigBuf = Buffer.from(signatureHeader);
      const expBuf = Buffer.from(expected);

      if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
        res.status(401).json({
          success: false,
          message: 'Meta webhook signature mismatch',
        });
        return;
      }

      req.metaSignatureVerified = true;
      next();
      return;
    }

    // In local setup before App Secret is entered, allow explicit processing flagged unverified
    req.metaSignatureVerified = false;
    next();
  } catch (err) {
    next(err);
  }
}
