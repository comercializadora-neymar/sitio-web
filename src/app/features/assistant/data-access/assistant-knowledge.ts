import { APP_SHARED_INFO } from '../../../core/config/app-info';
import { formatCop, lowestPricePerKg } from '../../../core/utils/product-price.util';
import { LANDING_PAGES_DATA } from '../../landing/data-access/landing.data';
import { AssistantIntent, AssistantProduct } from './assistant.model';

/**
 * Lo que sabe el asistente, armado con la información que ya publica el sitio (catálogo,
 * preguntas frecuentes, horarios, envíos y Términos y condiciones). Nunca confirma
 * disponibilidad ni precios del día: para eso deriva a WhatsApp.
 */
const { products, faq, trustBar } = LANDING_PAGES_DATA;
const { contact, schedules } = APP_SHARED_INFO;

const faqAnswer = (start: string): string =>
  faq.items.find((item) => item.question.startsWith(start))?.answer ?? '';

/** Nombres extra con que la gente pide cada pescado. */
const EXTRA_ALIASES: Record<string, readonly string[]> = {
  'mojarra-roja': ['tilapia roja', 'tilapia', 'mojarra'],
  'mojarra-negra': ['mojarra'],
  cachama: ['cachama blanca'],
};

export const ASSISTANT_PRODUCTS: readonly AssistantProduct[] = products.items.map((p) => ({
  name: p.name,
  aliases: [
    p.name.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''),
    ...(EXTRA_ALIASES[p.slug ?? ''] ?? []),
  ],
  presentation: p.presentation,
  sizes: p.sizes ?? [],
  pricePerKg: lowestPricePerKg(p),
}));

export const DEFAULT_SUGGESTIONS = [
  'Precios de hoy',
  'Métodos de pago',
  'Envíos',
  'Horarios',
  'Devoluciones',
] as const;

export const GREETING =
  '¡Hola! Soy el asistente de Comercializadora Neymar. Pregúntame por precios, envíos, pagos u horarios.';

export const FALLBACK =
  'No tengo esa información en este momento. Un asesor te puede ayudar por WhatsApp.';

export const UNKNOWN_AVAILABILITY =
  'No tengo esa información en este momento. Un asesor te puede confirmar la disponibilidad por WhatsApp.';

export const ADVISOR_LABEL = 'Hablar con un asesor';

const cities = trustBar.cities.filter((city) => city !== 'Todo el país');
const priceList = ASSISTANT_PRODUCTS.map(
  (p) => `• ${p.name}: desde ${formatCop(p.pricePerKg)}/kg`,
).join('\n');

export const ASSISTANT_INTENTS: readonly AssistantIntent[] = [
  {
    id: 'saludo',
    keywords: ['hola', 'buenas', 'buenos dias', 'buen dia', 'saludos'],
    reply: {
      text: '¡Hola! ¿En qué te ayudo? Puedo contarte precios, envíos, pagos u horarios.',
      suggestions: DEFAULT_SUGGESTIONS,
    },
  },
  {
    id: 'precios',
    keywords: ['precio*', 'cuanto', 'cuesta*', 'vale', 'valor', 'kilo*', 'kg', 'tarifa*', 'lista'],
    reply: {
      text: `Vendemos por kilo y el precio depende de la talla, es decir, del peso de cada pescado. Precio por kilo desde:\n${priceList}\n\n${products.seasonNotice.text}`,
      handoff: {
        label: 'Confirmar el precio de hoy',
        message: 'Hola, quiero confirmar los precios de hoy.',
      },
      suggestions: ASSISTANT_PRODUCTS.map((p) => p.name),
    },
  },
  {
    id: 'tallas',
    keywords: ['talla*', 'tamano*', 'peso', 'pesan', 'gramos', 'libra*'],
    reply: {
      text: 'Cada pescado se vende en talla Pequeño, Mediano o Grande según su peso, y el precio por kilo sube con la talla. Pregúntame por un pescado (por ejemplo, «bagre») y te muestro sus pesos y precios.',
      suggestions: ASSISTANT_PRODUCTS.map((p) => p.name),
    },
  },
  {
    id: 'pagos',
    keywords: [
      'pago*',
      'pagar',
      'transferencia*',
      'efectivo',
      'tarjeta*',
      'metodo*',
      'consignar',
      'consignacion',
    ],
    reply: {
      text: 'Puedes pagar directo en el local o por transferencia. Si necesitas otro medio de pago, pregúntale al asesor.',
      suggestions: ['Envíos', 'Horarios'],
    },
  },
  {
    id: 'envios',
    keywords: [
      'envi*',
      'domicilio*',
      'despacho*',
      'despachan',
      'llevan',
      'entrega*',
      'nacional',
      'transport*',
      'conductor',
      'flete',
      'ciudad*',
      ...cities.map((c) => c.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')),
      'bogota',
      'medellin',
      'monteria',
    ],
    reply: {
      text: `Sí. Enviamos con cadena de frío a ${cities.join(', ')} y al resto del país. En Magangué el domicilio es gratis. Puedes recibir con nuestra flota, con un transportador externo o mandar tu propio conductor. El valor del flete te lo confirma el asesor.`,
      handoff: { label: 'Cotizar mi envío', message: 'Hola, quiero cotizar un envío.' },
      suggestions: ['Métodos de pago', 'Cavas y empaque'],
    },
  },
  {
    id: 'horarios',
    keywords: [
      'horario*',
      'hora',
      'horas',
      'abren',
      'abierto*',
      'cierran',
      'atienden',
      'domingo*',
      'sabado*',
      'festivo*',
    ],
    reply: {
      text: `Atendemos ${schedules
        .map((s) => s.replace(':', ' de').replace(' – ', ' a '))
        .join(' y ')
        .toLowerCase()} ${contact.orderCutoff}.`
        .replace('m..', 'm.')
        .replace(/\u00a0/g, ' '),
      suggestions: ['¿Dónde están?', 'Envíos'],
    },
  },
  {
    id: 'ubicacion',
    keywords: [
      'donde',
      'direccion',
      'ubica*',
      'local',
      'punto fisico',
      'visitar*',
      'llegar',
      'bodega',
      'mapa',
    ],
    reply: {
      text: `Estamos en ${contact.location}. En la sección «Visítanos» de la página de inicio tienes el mapa y el botón «Cómo llegar».`,
      suggestions: ['Horarios'],
    },
  },
  {
    id: 'empaque',
    keywords: ['cava*', 'icopor', 'empaque*', 'empac*', 'canastilla*', 'hielo'],
    reply: {
      text: 'Para la cadena de frío usamos cavas de icopor y canastillas. Las cavas son de la comercializadora, tienen un ID y son reutilizables: se devuelven en buen estado después de la entrega. Las canastillas de plástico o cartón son de un solo uso y su costo va incluido.',
      suggestions: ['¿Cómo se calcula el total?'],
    },
  },
  {
    id: 'total',
    keywords: [
      'total',
      'formula',
      'factura*',
      'cobran',
      'gastos',
      'operativo*',
      'descuento*',
      'calcula*',
    ],
    reply: {
      text: 'El total se calcula así: productos + gastos operativos (hielo, pita y otros) + flete − descuentos + aumentos. El valor exacto de tu pedido te lo da el asesor.',
      handoff: { label: ADVISOR_LABEL, message: 'Hola, quiero saber el total de un pedido.' },
    },
  },
  {
    id: 'temporada',
    keywords: ['temporada', 'subienda', 'semana santa', 'veda', 'suben', 'bajan', 'caro', 'barato'],
    reply: {
      text: `${products.seasonNotice.title}: ${products.seasonNotice.text}`,
      suggestions: ['Precios de hoy'],
    },
  },
  {
    id: 'mayor',
    keywords: [
      'mayor',
      'mayorista*',
      'volumen',
      'restaurante*',
      'negocio*',
      'revend*',
      'reventa',
      'surtido',
      'cantidad*',
      'arroba*',
      'tienda*',
    ],
    reply: {
      text: `Vendemos por mayor a ${products.bulk.description.toLowerCase().replace(/\.$/, '')}: precio por volumen, mezcla a tu gusto y entrega programada. Un asesor te arma la cotización.`,
      handoff: {
        label: 'Cotizar por mayor',
        message: 'Hola, quiero una cotización de pescado por mayor.',
      },
    },
  },
  {
    id: 'devoluciones',
    keywords: ['devol*', 'cambio*', 'reclamo*', 'garantia', 'mal estado', 'queja*'],
    reply: {
      text: 'Hacemos devoluciones cuando el producto es distinto al que pediste o no cumple nuestros estándares de calidad. Escríbele al asesor con fotos del pedido.',
      handoff: { label: ADVISOR_LABEL, message: 'Hola, quiero hacer una devolución.' },
    },
  },
  {
    id: 'calidad',
    keywords: [
      'sanitari*',
      'higiene',
      'inocuidad',
      'ministerio',
      'salud',
      'calidad',
      'fresco*',
      'frescura',
      'congelado*',
    ],
    reply: { text: faqAnswer('¿Implementan medidas de cuidado'), suggestions: ['Cavas y empaque'] },
  },
  {
    id: 'contacto',
    keywords: [
      'telefono',
      'llamar',
      'numero',
      'whatsapp',
      'asesor*',
      'humano',
      'persona',
      'correo',
      'email',
      'contacto',
      'hablar',
    ],
    reply: {
      text: `Puedes llamarnos o escribirnos al ${contact.phoneStringPrimary}. Si quieres, te paso con un asesor por WhatsApp.`,
      handoff: { label: ADVISOR_LABEL, message: 'Hola, quisiera hablar con un asesor.' },
    },
  },
  {
    id: 'pedir',
    keywords: [
      'pedir',
      'pedido*',
      'comprar',
      'compra',
      'encargar',
      'ordenar',
      'quiero',
      'necesito',
      'separar',
      'reservar',
    ],
    reply: {
      text: 'Los pedidos se toman por WhatsApp. Cuéntale al asesor qué pescado, qué talla y cuántos kilos quieres.',
      handoff: { label: 'Hacer mi pedido', message: 'Hola, quiero hacer un pedido.' },
    },
  },
  {
    id: 'gracias',
    keywords: ['gracias', 'listo', 'perfecto', 'chao', 'adios', 'excelente'],
    reply: { text: '¡Con gusto! Si necesitas algo más, aquí estoy.' },
  },
];

/** Palabras que preguntan por disponibilidad ("¿tienen róbalo hoy?"). */
export const AVAILABILITY_KEYWORDS = [
  'tienen',
  'tiene',
  'hay',
  'disponible*',
  'disponibilidad',
  'stock',
  'queda',
  'quedan',
  'venden',
  'manejan',
];
