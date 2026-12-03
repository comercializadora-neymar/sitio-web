import { Injectable, computed, signal } from '@angular/core';
import { answer } from './assistant-engine';
import { DEFAULT_SUGGESTIONS, GREETING } from './assistant-knowledge';
import { AssistantMessage } from './assistant.model';

/** Estado del asistente: si está abierto y la conversación de esta visita (no se guarda). */
@Injectable({ providedIn: 'root' })
export class AssistantFacade {
  private nextId = 1;

  private readonly _open = signal(false);
  private readonly _seen = signal(false);
  private readonly _messages = signal<AssistantMessage[]>([
    { id: 0, from: 'bot', text: GREETING, suggestions: DEFAULT_SUGGESTIONS },
  ]);

  readonly open = this._open.asReadonly();
  /** El punto naranja del botón se apaga la primera vez que se abre el asistente. */
  readonly seen = this._seen.asReadonly();
  readonly messages = this._messages.asReadonly();
  /** Solo el último mensaje del asistente muestra sugerencias rápidas. */
  readonly lastBotId = computed(() => {
    const bots = this._messages().filter((m) => m.from === 'bot');
    return bots[bots.length - 1]?.id;
  });

  toggle(): void {
    this.setOpen(!this._open());
  }

  setOpen(open: boolean): void {
    this._open.set(open);
    if (open) {
      this._seen.set(true);
    }
  }

  /** Agrega la pregunta del usuario y la respuesta del asistente. */
  ask(question: string, now: Date = new Date()): void {
    const text = question.trim();
    if (!text) {
      return;
    }
    const reply = answer(text, now);
    this._messages.update((messages) => [
      ...messages,
      { id: this.nextId++, from: 'user', text },
      { id: this.nextId++, from: 'bot', ...reply },
    ]);
  }
}
