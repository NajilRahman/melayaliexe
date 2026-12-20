import { NextRequest, NextResponse } from 'next/server';

const INTERNAL_API_URL =
  process.env.INTERNAL_API_URL || process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:5000/api';

interface RedirectEntry {
  fromPath: string;
  toPath: string;
  statusCode: 301 | 302;
}

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/admin') ||
    pathname.includes('.')
  ) {
    return NextResponse.next();
  }

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 300);
    const res = await fetch(`${INTERNAL_API_URL}/public/redirects`, {
      signal: controller.signal,
      next: { revalidate: 30 },
    });
    clearTimeout(timer);

    if (res.ok) {
      const data = (await res.json()) as { redirects?: RedirectEntry[] };
      const match = (data.redirects || []).find((r) => r.fromPath === pathname);
      if (match) {
        const dest = match.toPath.startsWith('http')
          ? match.toPath
          : new URL(match.toPath, req.url).toString();
        return NextResponse.redirect(dest, match.statusCode || 301);
      }
    }
  } catch {
    // Fail open if backend is unreachable
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
