# Sistema de diseño — IsJuanDev (identidad 2027)

> Reemplaza la identidad oscura cyan/dorado ("tech/dev"). `rebranding-propuesta.md` queda como histórico.
> Hecho con la skill `frontend-design` (`.claude/skills/frontend-design`).

## Brief

- **Qué se vende:** páginas web y asistentes de WhatsApp con IA para pymes en Colombia (salones, consultorios, restaurantes, tiendas), con instalación + mensualidad.
- **Para quién:** dueños de negocio que viven en WhatsApp, no desarrolladores. No les importa el stack; les importa no perder clientes.
- **Trabajo principal de la página:** que pidan la **auditoría gratis de 90 s por WhatsApp**. Todo CTA termina en WhatsApp.
- **Tono:** cálido y cercano. Primera persona ("yo reviso tu caso"), frases cortas, sin jerga.

## Idea central

El momento más característico del mundo del cliente: **son las 9:41 pm, el negocio está cerrado y entra un mensaje de un cliente**. El hero cuenta esa escena: el titular plantea la hora y el chat la resuelve en vivo (única animación orquestada de la página). Todo lo demás es tranquilo y ordenado.

## Color

| Nombre | Hex | Token | Uso |
|---|---|---|---|
| Papel | `#FFFDF9` | `--background` | Fondo principal |
| Salvia | `#EEF3EC` | `--card` / `--muted` | Secciones alternas, tarjetas |
| Tinta | `#17241D` | `--foreground` | Texto. Verde casi negro, no `#111` |
| Verde respuesta | `#0B7A53` | `--primary` | Acciones (todas van a WhatsApp), enlaces, foco |
| Mango | `#FFC23D` | `--secondary` | Banda de la auditoría, insignias. Siempre con texto Tinta encima, nunca como color de texto |
| Burbuja | `#D9F5C9` | `--bubble` | Mensajes del asistente en el chat |

Texto secundario `#4E5F55`, bordes `#D7E0D5`. Contraste: Verde sobre Papel ≈5.2:1, Tinta sobre Mango ≈10:1.

## Tipografía

- **Bricolage Grotesque** (titulares, 700–800, tracking −0.02em): grotesca con trazos de pincel y ink-traps; recuerda los letreros pintados a mano de los negocios de barrio sin caer en lo rústico.
- **Figtree** (texto, 400–600): redonda y amable, muy legible en celular.
- Spline Sans Mono solo para bloques de código del blog/tips.
- Escala: 16 · 18 · 22 · 28 · 40 · 56/72 (hero). Líneas de texto ≤ 70 caracteres.

## Forma

- Botones en píldora (como un chat), tarjetas a 20 px, el chat a 28 px: el radio comunica jerarquía.
- Sin sombras grises genéricas; las tarjetas se separan por color (Salvia sobre Papel), no por sombra.
- Sin etiquetas en mayúsculas, sin "eyebrows" sobre cada título, sin flechas añadidas al texto de botones.
- Numeración solo donde hay secuencia real: los días del proceso y los pasos de la auditoría.

## Layout (alineado a la izquierda)

```
[nav: marca · Precios · Auditoría · Sobre mí ············ (Escríbeme por WhatsApp)]

HERO  ┌──────────────────────────┐  ┌──────────────┐
      │ Son las 9:41 pm y un     │  │  chat vivo   │
      │ cliente te escribe.      │  │  (anima 1 vez)│
      │ ¿Quién le responde?      │  │              │
      │ [Pedir auditoría gratis] │  └──────────────┘
      └──────────────────────────┘
AUDITORÍA (banda Mango) — 3 pasos reales: envías link → grabo → recibes en 24 h
PRECIOS — planes (carrusel en móvil, 3 columnas en escritorio)
MENSUALIDAD — Esencial / Crecimiento
PROCESO — Día 1 / Días 2–5 / Días 6–7
SOBRE MÍ — foto de Juan + 3 compromisos
ALGO MÁS GRANDE — lista compacta
FAQ
CIERRE — titular grande + CTA WhatsApp
```

## Revisión contra el brief (antes de construir)

- Primer plan: fondo crema + acento terracota + serif display. **Descartado**: es la estética "por defecto" de páginas generadas y no dice nada de WhatsApp ni de pymes. Se cambió a Papel casi blanco + Verde respuesta + Mango, que salen del propio mundo del cliente (WhatsApp, letreros de barrio).
- Primer hero: número grande + estadísticas. **Descartado**: no tenemos cifras reales que mostrar. Se cambió a la escena de las 9:41 pm, que es verdad para cualquier negocio.
- Animaciones de entrada por sección: **eliminadas** en la home; solo el chat del hero se anima, y respeta `prefers-reduced-motion`.
