/** Botón "Hablar con un asesor": abre WhatsApp con `message` ya escrito. */
export interface AssistantHandoff {
  label: string;
  message: string;
}

export interface AssistantReply {
  /** Texto de la respuesta; los saltos de línea se respetan en la burbuja. */
  text: string;
  handoff?: AssistantHandoff;
  /** Sugerencias rápidas que se muestran debajo de la respuesta. */
  suggestions?: readonly string[];
}

export interface AssistantMessage extends AssistantReply {
  id: number;
  from: 'bot' | 'user';
}

/** Tema que el asistente sabe responder, reconocido por palabras clave. */
export interface AssistantIntent {
  id: string;
  /** Palabras o frases ya normalizadas; terminadas en `*` se buscan como prefijo (`envi*`). */
  keywords: readonly string[];
  reply: AssistantReply;
}

/** Producto del catálogo tal como lo usa el asistente. */
export interface AssistantProduct {
  name: string;
  /** Formas de nombrarlo, normalizadas (p. ej. 'mojarra roja', 'tilapia'). */
  aliases: readonly string[];
  presentation?: string;
  sizes: readonly { label: string; weightRange: string; pricePerKg: number }[];
  pricePerKg: number;
}
