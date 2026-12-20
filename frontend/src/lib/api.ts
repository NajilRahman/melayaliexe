const PUBLIC_API_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
const INTERNAL_API_URL =
  process.env.INTERNAL_API_URL || process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:5000/api';

export function getApiBase(): string {
  return typeof window === 'undefined' ? INTERNAL_API_URL : PUBLIC_API_URL;
}

export async function fetchServerJson<T>(
  path: string,
  revalidateSeconds = 0
): Promise<T | null> {
  try {
    const res = await fetch(
      `${INTERNAL_API_URL}${path}`,
      revalidateSeconds > 0
        ? { next: { revalidate: revalidateSeconds } }
        : { cache: 'no-store' }
    );
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export async function clientApi<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const token =
    typeof window !== 'undefined' ? localStorage.getItem('malayali_admin_jwt') : null;

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...((options.headers as Record<string, string>) || {}),
  };

  if (token && !headers.Authorization) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${PUBLIC_API_URL}${path}`, {
    ...options,
    headers,
    credentials: 'include',
  });

  const isCsv = res.headers.get('content-type')?.includes('text/csv');
  if (isCsv) {
    if (!res.ok) throw new Error(`Request failed (${res.status})`);
    return (await res.text()) as unknown as T;
  }

  const data = (await res.json()) as T & { success?: boolean; message?: string };
  if (!res.ok) {
    throw new Error(data.message || `API Error (${res.status})`);
  }
  return data;
}
