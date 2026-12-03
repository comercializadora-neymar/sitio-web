import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  afterNextRender,
  afterRenderEffect,
  inject,
  output,
  viewChild,
} from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { AssistantFacade } from '../data-access/assistant.facade';
import { WhatsappService } from '../../../core/services/whatsapp.service';
import { WhatsappButton } from '../../../shared/components/whatsapp-button/whatsapp-button';
import { SvgIconComponent } from '../../../shared/icons/svg-icon.component';

/**
 * Panel del "Asistente C. Neymar": conversación, sugerencias rápidas y caja de pregunta.
 * En escritorio flota sobre el botón; en celular ocupa toda la pantalla.
 */
@Component({
  selector: 'app-assistant-panel',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgOptimizedImage, ReactiveFormsModule, WhatsappButton, SvgIconComponent],
  host: {
    role: 'dialog',
    'aria-labelledby': 'asistente-titulo',
    class:
      'fixed inset-0 z-[60] flex flex-col overflow-hidden bg-v-crema font-archivo text-v-tinta sm:inset-auto sm:right-6 sm:bottom-26 sm:h-[min(45rem,calc(100svh-10.5rem))] sm:w-100 sm:rounded-[20px] sm:shadow-[0_20px_50px_rgb(0_0_0/0.25)]',
  },
  template: `
    <div class="flex items-center gap-3 bg-marino py-4 pr-3 pl-4.5 text-white">
      <span
        class="flex size-11 shrink-0 items-center justify-center rounded-full bg-white"
        aria-hidden="true"
      >
        <img
          ngSrc="/marca/logo"
          ngSrcset="96w"
          sizes="32px"
          [loaderParams]="{ fallbackWidth: 96 }"
          alt=""
          width="32"
          height="26"
          class="h-6.5 w-8 object-contain"
        />
      </span>
      <div class="flex min-w-0 flex-col gap-0.5">
        <h2 id="asistente-titulo" class="text-[1.0625rem] leading-tight font-extrabold">
          Asistente C. Neymar
        </h2>
        <p class="flex items-center gap-1.5 text-xs text-white/80">
          <span class="size-2 rounded-full bg-whatsapp" aria-hidden="true"></span>
          En línea · responde al instante
        </p>
      </div>
      <button
        type="button"
        (click)="closed.emit()"
        class="ml-auto flex size-10 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-white"
        aria-label="Cerrar el asistente"
      >
        <app-svg-icon icon="close" size="22px" color="white" aria-hidden="true" />
      </button>
    </div>

    <div
      #log
      class="flex flex-1 flex-col gap-3 overflow-y-auto overscroll-contain p-4"
      role="log"
      aria-live="polite"
      aria-label="Conversación con el asistente"
    >
      @for (message of facade.messages(); track message.id) {
        @if (message.from === 'bot') {
          <div class="flex flex-col gap-3 pr-12">
            <div
              class="flex flex-col gap-2.5 rounded-[4px_16px_16px_16px] bg-white px-3.5 py-3 text-sm leading-[1.45]"
            >
              <p class="whitespace-pre-line">
                <span class="sr-only">Asistente: </span>{{ message.text }}
              </p>
              @if (message.handoff; as handoff) {
                <app-whatsapp-button
                  [href]="whatsappLink(handoff.message)"
                  [label]="handoff.label"
                  size="sm"
                />
              }
            </div>
            @if (message.suggestions?.length && message.id === facade.lastBotId()) {
              <div class="flex flex-wrap gap-2" role="group" aria-label="Preguntas sugeridas">
                @for (suggestion of message.suggestions; track suggestion) {
                  <button
                    type="button"
                    (click)="ask(suggestion)"
                    class="rounded-full border-[1.2px] border-marino bg-white px-3 py-1.5 text-[0.8125rem] font-semibold text-marino transition-colors hover:bg-marino hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-marino"
                  >
                    {{ suggestion }}
                  </button>
                }
              </div>
            }
          </div>
        } @else {
          <div class="flex justify-end pl-16">
            <p
              class="rounded-[16px_4px_16px_16px] bg-marino px-3.5 py-3 text-sm leading-[1.45] text-white"
            >
              <span class="sr-only">Tú: </span>{{ message.text }}
            </p>
          </div>
        }
      }
    </div>

    <form
      [formGroup]="form"
      (ngSubmit)="send()"
      class="flex items-center gap-2.5 border-t border-v-tinta/10 bg-white py-3 pr-3 pl-4"
    >
      <label for="asistente-pregunta" class="sr-only">Escribe tu pregunta</label>
      <input
        #input
        id="asistente-pregunta"
        type="text"
        formControlName="question"
        maxlength="300"
        autocomplete="off"
        placeholder="Escribe tu pregunta…"
        class="min-w-0 flex-1 rounded-md bg-transparent px-1 py-2 text-base placeholder:text-v-tinta/60 focus-visible:outline-2 focus-visible:outline-marino sm:text-sm"
      />
      <button
        type="submit"
        class="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-naranja-oscuro text-white transition-colors hover:bg-[#B8651A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-v-tinta"
        aria-label="Enviar pregunta"
      >
        <app-svg-icon icon="send" size="18px" color="white" aria-hidden="true" />
      </button>
    </form>
    <p class="bg-white px-4 pb-3 text-[0.6875rem] text-v-tinta/65">
      Respuestas automáticas · Los pedidos se confirman por WhatsApp
    </p>
  `,
})
export class AssistantPanel {
  protected readonly facade = inject(AssistantFacade);
  private readonly whatsapp = inject(WhatsappService);

  readonly closed = output<void>();

  /** `[formGroup]` hace que Enter dispare `ngSubmit` sin recargar la página. */
  protected readonly form = new FormGroup({
    question: new FormControl('', { nonNullable: true }),
  });
  private readonly log = viewChild.required<ElementRef<HTMLElement>>('log');
  private readonly input = viewChild.required<ElementRef<HTMLInputElement>>('input');

  constructor() {
    afterNextRender(() => this.input().nativeElement.focus());
    // Baja al último mensaje cada vez que llega uno.
    afterRenderEffect(() => {
      this.facade.messages();
      const el = this.log().nativeElement;
      el.scrollTop = el.scrollHeight;
    });
  }

  protected send(): void {
    this.ask(this.form.controls.question.value);
    this.form.reset();
  }

  protected ask(text: string): void {
    this.facade.ask(text);
  }

  protected whatsappLink(message: string): string {
    return this.whatsapp.getLinkWithText(message);
  }
}
