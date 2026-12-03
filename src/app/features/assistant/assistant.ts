import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  Injector,
  afterNextRender,
  inject,
  viewChild,
} from '@angular/core';
import { AssistantFacade } from './data-access/assistant.facade';
import { AssistantPanel } from './ui/assistant-panel';
import { SvgIconComponent } from '../../shared/icons/svg-icon.component';

/**
 * Botón flotante del asistente (abajo a la derecha, en todas las páginas) y su panel.
 * El panel se carga recién la primera vez que se abre (`@defer`) y se cierra con Escape.
 */
@Component({
  selector: 'app-assistant',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AssistantPanel, SvgIconComponent],
  host: { '(document:keydown.escape)': 'onEscape()' },
  template: `
    @defer (when facade.open(); prefetch on idle) {
      @if (facade.open()) {
        <app-assistant-panel id="asistente-panel" (closed)="close()" />
      }
    }

    <div
      class="fixed right-4 bottom-4 z-50 font-archivo sm:right-6 sm:bottom-6 print:hidden"
      [class.max-sm:hidden]="facade.open()"
    >
      <button
        #launcher
        type="button"
        (click)="facade.toggle()"
        class="group flex items-center gap-2.5 rounded-full focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-marino"
        aria-controls="asistente-panel"
        [attr.aria-expanded]="facade.open()"
        [attr.aria-label]="
          facade.open() ? 'Cerrar el asistente' : 'Abrir el asistente: ¿dudas? pregúntame'
        "
      >
        @if (!facade.open()) {
          <span
            class="hidden rounded-xl bg-white px-3.5 py-2.5 text-sm font-bold text-marino shadow-[0_6px_18px_rgb(0_0_0/0.15)] transition-transform group-hover:-translate-x-1 sm:block motion-reduce:transition-none"
            aria-hidden="true"
          >
            ¿Dudas? Pregúntame
          </span>
        }
        <span
          class="relative flex size-16 items-center justify-center rounded-full bg-marino text-white shadow-[0_8px_22px_rgb(30_58_123/0.4)] transition-transform group-hover:scale-105 motion-reduce:transition-none"
          aria-hidden="true"
        >
          <app-svg-icon [icon]="facade.open() ? 'close' : 'chat'" size="28px" color="white" />
          @if (!facade.seen()) {
            <span
              class="absolute top-0.5 right-0.5 size-4 rounded-full border-2 border-white bg-naranja"
            ></span>
          }
        </span>
      </button>
    </div>
  `,
})
export class Assistant {
  protected readonly facade = inject(AssistantFacade);
  private readonly injector = inject(Injector);
  private readonly launcher = viewChild.required<ElementRef<HTMLButtonElement>>('launcher');

  /** Cierra y devuelve el foco al botón (en celular el botón reaparece al cerrar, por eso se espera al render). */
  protected close(): void {
    this.facade.setOpen(false);
    afterNextRender(() => this.launcher().nativeElement.focus(), { injector: this.injector });
  }

  protected onEscape(): void {
    if (this.facade.open()) {
      this.close();
    }
  }
}
