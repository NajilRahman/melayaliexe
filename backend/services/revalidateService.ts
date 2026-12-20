import { env } from '../config/env';

export async function triggerFrontendRevalidation(paths: string[] = ['/']): Promise<boolean> {
  try {
    const res = await fetch(`${env.frontendUrl}/api/revalidate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-revalidate-secret': env.revalidateSecret,
      },
      body: JSON.stringify({ paths }),
    });
    return res.ok;
  } catch {
    // Frontend might not be running during CLI seed or offline mode
    return false;
  }
}
