import { ImageResponse } from 'next/og'
export function socialImage(title: string, label: string) {
  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          width: '100%',
          height: '100%',
          backgroundColor: '#080A0F',

          color: '#F4F6FA',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', fontSize: 40, fontWeight: 700 }}>isJuanDev</div>
        <div
          style={{
            display: 'flex',
            fontSize: title.length > 60 ? 66 : 84,
            fontWeight: 700,
            lineHeight: 1.03,
            letterSpacing: -3,
          }}
        >
          {title}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 30, color: '#91C5FF' }}>
          <span>{label}</span>
          <span>isjuandev.com</span>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  )
}
