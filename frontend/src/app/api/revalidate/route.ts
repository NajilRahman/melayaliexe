import { revalidatePath } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const secret = req.headers.get('x-revalidate-secret');
  const expected = process.env.REVALIDATE_SECRET || 'malayali_exe_revalidate_secret_2026';

  if (secret !== expected) {
    return NextResponse.json({ success: false, message: 'Invalid secret' }, { status: 401 });
  }

  try {
    const body = (await req.json()) as { paths?: string[] };
    const paths = Array.isArray(body.paths) && body.paths.length > 0 ? body.paths : ['/'];
    for (const p of paths) {
      revalidatePath(p);
    }
    return NextResponse.json({ success: true, revalidated: paths });
  } catch (err) {
    return NextResponse.json(
      { success: false, message: err instanceof Error ? err.message : 'Revalidate failed' },
      { status: 500 }
    );
  }
}
