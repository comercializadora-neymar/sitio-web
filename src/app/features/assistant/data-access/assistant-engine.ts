import { formatCop } from '../../../core/utils/product-price.util';
import {
  ADVISOR_LABEL,
  ASSISTANT_INTENTS,
  ASSISTANT_PRODUCTS,
  AVAILABILITY_KEYWORDS,
  DEFAULT_SUGGESTIONS,
  FALLBACK,
  UNKNOWN_AVAILABILITY,
} from './assistant-knowledge';
import { AssistantIntent, AssistantProduct, AssistantReply } from './assistant.model';

/** Minúsculas, sin tildes ni signos: "¿Envían a Cartagena?" → "envian a cartagena". */
export function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** `envi*` coincide con "envio", "envian"…; sin `*` debe ser la palabra o frase completa. */
function matches(question: string, keyword: string): boolean {
  const prefix = keyword.endsWith('*');
  const word = prefix ? keyword.slice(0, -1) : keyword;
  return new RegExp(`(^| )${word}${prefix ? '' : '( |$)'}`).test(question);
}

function bestIntent(question: string): AssistantIntent | undefined {
  let best: AssistantIntent | undefined;
  let bestScore = 0;
  for (const intent of ASSISTANT_INTENTS) {
    const score = intent.keywords.filter((k) => matches(question, k)).length;
    if (score > bestScore) {
      best = intent;
      bestScore = score;
    }
  }
  return best;
}

function mentionedProducts(question: string): AssistantProduct[] {
  const exact = ASSISTANT_PRODUCTS.filter((p) =>
    p.aliases.slice(0, 1).some((a) => matches(question, a)),
  );
  if (exact.length) {
    return exact;
  }
  return ASSISTANT_PRODUCTS.filter((p) => p.aliases.some((a) => matches(question, a)));
}

/** Temas en los que, si nombran un pescado, se responde con la ficha del pescado. */
const PRODUCT_TOPICS = new Set(['precios', 'tallas', 'pedir', 'mayor']);

function productReply(
  found: AssistantProduct[],
  wantsToOrder: boolean,
  asksAvailability: boolean,
): AssistantReply {
  const lines = found.map((p) => {
    const sizes = p.sizes
      .map((s) => `• ${s.label} (${s.weightRange}): ${formatCop(s.pricePerKg)}/kg`)
      .join('\n');
    const title = p.presentation ? `${p.name} · ${p.presentation.toLowerCase()}` : p.name;
    return `${title}\n${sizes || `Desde ${formatCop(p.pricePerKg)}/kg`}`;
  });
  const names = found.map((p) => p.name).join(' y ');
  const intro = asksAvailability
    ? `Sí manejamos ${names}. La disponibilidad cambia cada día, así que un asesor te la confirma.\n\n`
    : '';
  return {
    text: `${intro}${lines.join('\n\n')}\n\nDime qué talla o cuántos kilos quieres y el asesor te confirma el precio del día.`,
    handoff: {
      label: wantsToOrder ? `Pedir ${names}` : ADVISOR_LABEL,
      message: `Hola, quiero pedir ${names}.`,
    },
    suggestions: ['Envíos', 'Métodos de pago'],
  };
}

/** Día y hora en Colombia (UTC−5, sin horario de verano). */
function bogotaTime(now: Date): { day: number; hour: number } {
  const local = new Date(now.getTime() - 5 * 60 * 60 * 1000);
  return { day: local.getUTCDay(), hour: local.getUTCHours() + local.getUTCMinutes() / 60 };
}

/**
 * Si el asesor no está atendiendo, cuándo vuelve. Horario: lunes a sábado 7 a. m.–5 p. m. y
 * domingo 9 a. m.–12 m. Devuelve `null` dentro del horario.
 */
export function advisorReturn(now: Date): string | null {
  const { day, hour } = bogotaTime(now);
  const sunday = day === 0;
  const opens = sunday ? 9 : 7;
  const closes = sunday ? 12 : 17;
  if (hour >= opens && hour < closes) {
    return null;
  }
  if (hour < opens) {
    return `hoy desde las ${opens} a. m.`;
  }
  return day === 6 ? 'mañana desde las 9 a. m.' : 'mañana desde las 7 a. m.';
}

/** Responde una pregunta con lo que sabe el sitio; si no sabe, deriva a WhatsApp con la pregunta escrita. */
export function answer(rawQuestion: string, now: Date = new Date()): AssistantReply {
  const question = normalize(rawQuestion);
  const intent = bestIntent(question);
  const products = mentionedProducts(question);
  const asksAvailability = AVAILABILITY_KEYWORDS.some((k) => matches(question, k));

  let reply: AssistantReply;
  if (products.length && (!intent || PRODUCT_TOPICS.has(intent.id) || asksAvailability)) {
    reply = productReply(products, intent?.id === 'pedir', asksAvailability);
  } else if (intent) {
    reply = intent.reply;
  } else {
    reply = {
      text: asksAvailability ? UNKNOWN_AVAILABILITY : FALLBACK,
      handoff: { label: ADVISOR_LABEL, message: `Hola, tengo una pregunta: ${rawQuestion.trim()}` },
      suggestions: DEFAULT_SUGGESTIONS,
    };
  }

  const returns = reply.handoff ? advisorReturn(now) : null;
  return returns
    ? {
        ...reply,
        text: `${reply.text}\n\nAhora estamos fuera de horario: el asesor te responde ${returns}`,
      }
    : reply;
}
