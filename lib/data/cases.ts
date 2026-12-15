import { projects } from './content'

export const cases = [
  {
    id: 1,
    slug: 'nexobite',
    service: 'asistente-whatsapp-ia',
    problem: 'El equipo recibe las mismas preguntas por WhatsApp mientras intenta cerrar ventas.',
    solution:
      'El asistente recoge la consulta, filtra prospectos y permite agendar una cita o tomar un pedido.',
    steps: ['Consulta por WhatsApp', 'Clasificación del contacto', 'Cita o pedido'],
  },
  {
    id: 4,
    slug: 'viralyshop',
    service: 'paginas-web',
    problem: 'El comprador necesita entender el producto y saber cómo pagar al recibirlo.',
    solution: 'Una página reúne el producto, el carrito y el pedido contra entrega en un mismo recorrido.',
    steps: ['Ficha del producto', 'Carrito', 'Pago contra entrega'],
  },
  {
    id: 7,
    slug: 'menu-digital',
    service: 'sistemas-a-medida',
    problem: 'El restaurante necesita identificar de qué mesa viene cada pedido.',
    solution:
      'Cada mesa tiene un QR propio. El cliente abre la carta en el móvil y el sistema vincula el pedido a la mesa.',
    steps: ['Código QR', 'Menú en el celular', 'Pedido por mesa'],
  },
].map((c) => ({ ...projects.find((p) => p.id === c.id)!, ...c }))
