import { ImageResponse } from 'next/og'

export const alt = 'IsJuanDev — Páginas web y asistentes de WhatsApp con IA para negocios'
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

// Identidad 2027 (ver design.md)
const PAPEL = '#FFFDF9'
const TINTA = '#17241D'
const VERDE = '#0B7A53'
const MANGO = '#FFC23D'
const BURBUJA = '#D9F5C9'
const SALVIA = '#EEF3EC'

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          background: PAPEL,
          color: TINTA,
          padding: '64px 72px',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: 640 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 34, fontWeight: 800, letterSpacing: '-0.03em' }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 24,
                background: VERDE,
                color: PAPEL,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 30,
              }}
            >
              j
            </div>
            IsJuanDev
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.02, letterSpacing: '-0.035em' }}>
              Son las 9:41 p. m. y un cliente te está escribiendo.
            </div>
            <div style={{ fontSize: 27, lineHeight: 1.35, color: '#4E5F55' }}>
              Webs que hacen que te escriban y asistentes de WhatsApp que responden por ti.
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 18, fontSize: 22 }}>
            <div style={{ display: 'flex', background: MANGO, padding: '10px 22px', borderRadius: 999, fontWeight: 700 }}>
              Auditoría gratis en 90 s
            </div>
            <div style={{ display: 'flex', color: '#4E5F55' }}>isjuandev.com</div>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            marginLeft: 'auto',
            width: 380,
            alignSelf: 'center',
            background: SALVIA,
            borderRadius: 32,
            overflow: 'hidden',
          }}
        >
          <div style={{ display: 'flex', background: VERDE, color: PAPEL, padding: '20px 26px', fontSize: 22, fontWeight: 700 }}>
            Asistente de tu negocio
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, padding: 24, fontSize: 20, lineHeight: 1.3 }}>
            <div style={{ display: 'flex', alignSelf: 'flex-start', background: PAPEL, padding: '12px 16px', borderRadius: 18, maxWidth: 280 }}>
              Hola, ¿tienen cita para mañana?
            </div>
            <div style={{ display: 'flex', alignSelf: 'flex-end', background: BURBUJA, padding: '12px 16px', borderRadius: 18, maxWidth: 290 }}>
              ¡Hola! Sí, tengo 10:00 a. m. y 4:30 p. m. ¿Cuál te sirve?
            </div>
            <div style={{ display: 'flex', alignSelf: 'flex-start', background: PAPEL, padding: '12px 16px', borderRadius: 18 }}>
              La de 4:30, por favor
            </div>
            <div style={{ display: 'flex', alignSelf: 'flex-end', background: BURBUJA, padding: '12px 16px', borderRadius: 18, maxWidth: 290 }}>
              Listo, quedó agendada.
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
