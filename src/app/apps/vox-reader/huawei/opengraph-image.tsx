import { ImageResponse } from 'next/og';

export const alt = 'Vox Reader for Huawei: your books, read aloud offline. One hour free daily.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(<div style={{ width: '100%', height: '100%', background: '#f4f3ed', color: '#172e28', display: 'flex', padding: '64px 76px', flexDirection: 'column', justifyContent: 'space-between' }}>
    <div style={{ display: 'flex', fontSize: 23, letterSpacing: '4px' }}>VOX READER / HUAWEI ANDROID</div>
    <div style={{ display: 'flex', flexDirection: 'column', fontSize: 84, fontWeight: 700, letterSpacing: '-4px', lineHeight: 1.05 }}><div>Your books.</div><div>Read aloud offline.</div></div>
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 25 }}><div style={{ display: 'flex', background: '#183f39', color: '#f4f3ed', padding: '17px 26px', borderRadius: 40 }}>One hour free each day</div><div>Tendercraft</div></div>
  </div>, { ...size });
}
