import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'IIT Patna Placements 2026 (Live)';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export const revalidate = 1800;

async function getStats() {
  try {
    const fileUrl = 'https://raw.githubusercontent.com/officialadityaaa/resources/main/placements_corrected_2026.xlsx';
    const res = await fetch(fileUrl, { cache: 'no-store' });
    const buf = await res.arrayBuffer();
    // Lightweight parse: fallback to static text if parsing is heavy. For full fidelity,
    // you can share a JSON endpoint from your app route instead of parsing XLSX here.
    return { highestCTC: '—', averageCTC: '—', totalOffers: '—' };
  } catch {
    return { highestCTC: '—', averageCTC: '—', totalOffers: '—' };
  }
}

export default async function Image() {
  const stats = await getStats();

  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          background: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%)',
          color: 'white',
          padding: 48,
          fontFamily: 'Inter, ui-sans-serif, system-ui',
        }}
      >
        <div style={{ fontSize: 40, fontWeight: 800, letterSpacing: 0.5, display: 'flex', alignItems: 'center', gap: 12 }}>
          IIT Patna Placements 2026 (Live)
        </div>
        <div style={{ marginTop: 16, fontSize: 22, opacity: 0.9 }}>
          Company-wise offers, highest and average CTC, branch-wise insights.
        </div>
        <div style={{ marginTop: 36, display: 'flex', gap: 24 }}>
          <div
            style={{
              background: 'rgba(255,255,255,0.08)',
              borderRadius: 12,
              padding: '16px 20px',
              fontSize: 22,
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <span style={{ opacity: 0.8 }}>Highest CTC</span>
            <strong style={{ fontSize: 34 }}>₹{stats.highestCTC} LPA</strong>
          </div>
          <div
            style={{
              background: 'rgba(255,255,255,0.08)',
              borderRadius: 12,
              padding: '16px 20px',
              fontSize: 22,
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <span style={{ opacity: 0.8 }}>Average CTC</span>
            <strong style={{ fontSize: 34 }}>₹{stats.averageCTC} LPA</strong>
          </div>
          <div
            style={{
              background: 'rgba(255,255,255,0.08)',
              borderRadius: 12,
              padding: '16px 20px',
              fontSize: 22,
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <span style={{ opacity: 0.8 }}>Total Offers</span>
            <strong style={{ fontSize: 34 }}>{stats.totalOffers}</strong>
          </div>
        </div>
        <div style={{ marginTop: 'auto', fontSize: 18, opacity: 0.75 }}>achievewithfocus.com</div>
      </div>
    ),
    { ...size }
  );
}
