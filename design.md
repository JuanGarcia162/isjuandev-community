# Sistema de diseño — IsJuanDev (identidad 2027 · Noche azul)

> Versión oscura única de la identidad 2027 (diciembre 2026). No hay tema claro. `rebranding-propuesta.md` queda como histórico.
> Hecho con la skill `frontend-design` (`.claude/skills/frontend-design`).

## Brief

- **Qué se vende:** páginas web y asistentes de WhatsApp con IA para pymes en Colombia (salones, consultorios, restaurantes, tiendas), con instalación + mensualidad.
- **Para quién:** dueños de negocio que viven en WhatsApp, no desarrolladores. No les importa el stack; les importa no perder clientes.
- **Trabajo principal de la página:** que pidan la **auditoría gratis de 90 s por WhatsApp**. Todo CTA termina en WhatsApp.
- **Tono:** cálido y cercano. Primera persona ("yo reviso tu caso"), frases cortas, sin jerga.

## Idea central

El momento más característico del mundo del cliente: **son las 9:41 p. m., el negocio está cerrado y entra un mensaje**. El modo oscuro refuerza esa escena nocturna. El hero la plantea, la sección "El costo de no responder" la cuenta con scroll (te escriben → nadie responde → le escribió a otro → o le responde tu asistente) y el cierre la retoma.

## Color

| Nombre | Hex | Token | Uso |
|---|---|---|---|
| Noche | `#0B1220` | `--background` | Fondo. Azul marino casi negro, nunca `#000` |
| Superficie | `#111B2E` | `--card` | Tarjetas y secciones alternas |
| Superficie 2 | `#18253D` | `--surface-2` | Elementos sobre tarjetas, mensajes del cliente |
| Nube | `#EEF2F8` | `--foreground` | Texto principal, blanco azulado |
| Texto secundario | `#A3B1C6` | `--muted-foreground` | |
| Borde | `#23324D` | `--border` | |
| Celeste | `#7CC4FF` | `--primary` | La acción principal (CTA), cifras, foco. Texto Noche encima |
| Azul | `#3B82F6` | `--secondary` | Todo lo que es conversación: checks, "en línea", botón flotante, logo |
| Burbuja | `#1E3A6B` | `--bubble` | Mensajes del asistente |

Contraste: Nube sobre Noche ≈17:1, Celeste sobre Noche ≈10:1, Noche sobre Azul ≈5:1, texto secundario sobre Noche ≈8:1.

## Movimiento

Un solo momento orquestado al cargar: el chat del hero. Una sección con scroll: "El costo de no responder" (celular fijo en escritorio, lista en móvil). El resto del movimiento solo responde a una acción: el selector de precios (`AnimatedPrice`) y el acordeón de la FAQ. Todo respeta "reducir movimiento" vía `MotionProvider`.

`Reveal` ya no anima: se conserva como contenedor para no tocar las páginas internas.

## Qué evitamos (aspecto "hecho por IA")

- Fundido hacia arriba en cada sección, titulares palabra por palabra, cifras que cuentan, cintas infinitas.
- Halos de color, rejillas de fondo, brillos que siguen al cursor, sombras de color, desenfoque en la barra de navegación.
- Etiquetas encima de cada título y una palabra del titular en otro color.
- Bento con gráficos o calendarios falsos; tarjetas iguales para todo. Las tarjetas solo se usan donde hay que comparar (precios).
- Separadores con punto medio ("A · B") y flechas añadidas a enlaces.

## Tipografía

- **Instrument Sans** para todo (titulares y texto), una sola familia. Neogrotesca sobria de trazos rectos: se ve profesional sin ser fría. Reemplazó a Bricolage Grotesque + Figtree, que se leían demasiado informales.
- Titulares en 600 (seminegrita), tracking −0.025em en los grandes; texto en 400. La familia llega hasta 700, así que no se usa 800.
- Spline Sans Mono solo para bloques de código del blog/tips.
- Escala: 16 · 18 · 22 · 28 · 40 · 56/72 (hero). Líneas de texto ≤ 70 caracteres.

## Forma

- Botones en píldora (como un chat), tarjetas a 20 px, el chat a 28 px: el radio comunica jerarquía.
- Las tarjetas se separan por superficie y borde; los halos de color (celeste o azul) se reservan para el paquete recomendado, el chat y el celular.
- Sin etiquetas en mayúsculas, sin "eyebrows" sobre cada título, sin flechas añadidas al texto de botones.
- Numeración solo donde hay secuencia real: los días del proceso y los pasos de la auditoría.

## Layout de la home

```
[nav: IsJuanDev (solo texto) · Servicios · Precios · Blog · Sobre mí ······ Contacto (Escríbeme)]
HERO — titular + chat vivo
EL COSTO DE NO RESPONDER — scroll con celular fijo (4 escenas)
LO QUE HAGO — dos columnas: la web y el asistente
AUDITORÍA GRATIS — banda Celeste, 3 pasos
PRECIOS — selector Pago único/Mensual, 3 paquetes, comparativa, mensualidades, algo más grande
PROCESO — Día 1 / Días 2–5 / Días 6–7
SOBRE MÍ — foto + 3 hechos
TESTIMONIOS — solo si hay testimonios reales
FAQ — acordeón
CIERRE — titular grande + CTA
```

Cada sección vive en `components/sections/*`. Los precios salen solo de `lib/data/pricing.ts`.

## Revisión contra el brief (antes de construir)

- Primer plan: fondo crema + acento terracota + serif display. **Descartado**: es la estética "por defecto" de páginas generadas y no dice nada de WhatsApp ni de pymes. Se cambió a Papel casi blanco + Verde respuesta + Mango, que salen del propio mundo del cliente (WhatsApp, letreros de barrio).
- Primer hero: número grande + estadísticas. **Descartado**: no tenemos cifras reales que mostrar. Se cambió a la escena de las 9:41 pm, que es verdad para cualquier negocio.
- Animaciones de entrada por sección: eliminadas en la versión clara y **recuperadas en Noche** a pedido del cliente, con un sistema único (`components/motion`) y respetando `prefers-reduced-motion`.
- Modo oscuro: se evitó el típico "negro + verde ácido" usando Mango como acción y un fondo con tinte verde, no negro puro.

## Pantallas grandes

Todo se mide en `rem` (contenedor 73.75rem, espacios, tipografía, anchos fijos). `app/globals.css` sube el tamaño base de `html` por ancho: 16 px hasta 1679, 17 en 1680, 18 en 1920, 20 en 2240, 22 en 2560, 27 en 3200 y 32 en 3840 (4K se ve como 1080p al doble). No usar medidas en `px` salvo bordes de 1–3 px y breakpoints.
