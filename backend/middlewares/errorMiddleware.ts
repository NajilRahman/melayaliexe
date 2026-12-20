import { NextFunction, Request, Response } from 'express';

export function notFoundHandler(req: Request, res: Response): void {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
}

export function errorHandler(
  err: Error & { statusCode?: number; code?: number },
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  console.error('[API Error]', err);
  const statusCode = err.statusCode || (err.code === 11000 ? 409 : 500);
  res.status(statusCode).json({
    success: false,
    message:
      err.code === 11000
        ? 'Duplicate entry already exists for a unique field.'
        : err.message || 'Internal Server Error',
  });
}
