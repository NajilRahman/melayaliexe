import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Malayali.exe — Websites, Software & Digital Solutions in Kerala';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: '#050505',
          color: '#FFFFFF',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div
            style={{
              width: '18px',
              height: '18px',
              borderRadius: '999px',
              background: '#C3F836',
            }}
          />
          <span style={{ fontSize: '24px', color: '#C3F836', letterSpacing: '0.15em' }}>
            WEBSITES • SOFTWARE • DIGITAL SOLUTIONS
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', fontSize: '86px', fontWeight: 800 }}>
            <span>Malayali</span>
            <span style={{ color: '#C3F836' }}>.exe</span>
          </div>
          <div style={{ fontSize: '34px', color: '#D1D5DB', maxWidth: '920px', lineHeight: 1.35 }}>
            Static Sites from ₹999 • Business Websites ₹2,999 • E-Commerce ₹4,999 • Software ₹9,999
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid #262926',
            paddingTop: '24px',
            fontSize: '24px',
            color: '#9CA3AF',
          }}
        >
          <span>Serving all 14 Kerala Districts</span>
          <span style={{ color: '#C3F836' }}>@malayali.exe</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
