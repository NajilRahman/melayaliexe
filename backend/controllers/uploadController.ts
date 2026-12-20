import fs from 'fs';
import path from 'path';
import { Request, Response } from 'express';

const UPLOAD_DIR = path.resolve(process.cwd(), 'uploads');

export async function uploadCmsImage(req: Request, res: Response): Promise<void> {
  const { filename, dataUrl } = req.body as { filename?: string; dataUrl?: string };
  if (!dataUrl || !dataUrl.startsWith('data:image/')) {
    res.status(400).json({ success: false, message: 'Valid base64 image dataUrl is required.' });
    return;
  }

  const match = dataUrl.match(/^data:image\/(png|jpeg|jpg|webp);base64,(.+)$/i);
  if (!match) {
    res.status(400).json({ success: false, message: 'Only PNG, JPG, or WEBP images supported.' });
    return;
  }

  const ext = match[1].toLowerCase() === 'jpeg' ? 'jpg' : match[1].toLowerCase();
  const base64Data = match[2];
  const buffer = Buffer.from(base64Data, 'base64');

  if (buffer.length > 5 * 1024 * 1024) {
    res.status(400).json({ success: false, message: 'Image must be under 5MB.' });
    return;
  }

  if (!fs.existsSync(UPLOAD_DIR)) {
    fs.mkdirSync(UPLOAD_DIR, { recursive: true });
  }

  const safeBase = (filename || 'asset')
    .replace(/\.[^.]+$/, '')
    .replace(/[^a-zA-Z0-9_-]/g, '-')
    .toLowerCase()
    .slice(0, 40);
  const finalName = `${safeBase}-${Date.now()}.${ext}`;
  const outPath = path.join(UPLOAD_DIR, finalName);

  fs.writeFileSync(outPath, buffer);

  const protocol = req.protocol;
  const host = req.get('host');
  const url = `${protocol}://${host}/uploads/${finalName}`;

  res.status(201).json({
    success: true,
    filename: finalName,
    url,
  });
}
