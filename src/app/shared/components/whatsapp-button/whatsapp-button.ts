import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { SvgIconComponent } from '../../icons/svg-icon.component';
import { APP_SHARED_INFO } from '../../../core/config/app-info';

export type WhatsappButtonVariant = 'block' | 'pill';
export type WhatsappButtonSize = 'sm' | 'md' | 'lg';

const ICON_SIZE: Record<WhatsappButtonSize, string> = { sm: '18px', md: '20px', lg: '24px' };

const BLOCK_ICON: Record<WhatsappButtonSize, string> = { sm: 'size-10', md: 'size-12.5', lg: 'size-14' };
const BLOCK_LABEL: Record<WhatsappButtonSize, string> = {
  sm: 'px-4 text-sm',
  md: 'px-4.5 text-base',
  lg: 'px-6 text-lg',
};

/**
 * Botón de pedido del rediseño: icono de WhatsApp sobre verde + etiqueta en marino.
 * - `block`: bloques rectos (hero, tarjetas, cierre).
 * - `pill`: píldora con icono circular (navegación).
 */
@Component({
  selector: 'app-whatsapp-button',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SvgIconComponent],
  template: `
    <a
      [href]="href()"
      target="_blank"
      rel="noopener noreferrer"
      [attr.aria-label]="ariaLabel() || null"
      class="group inline-flex items-center font-archivo font-bold text-white transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-v-tinta motion-reduce:transition-none motion-reduce:hover:translate-y-0"
      [class]="linkClasses()"
    >
      <span
        class="flex shrink-0 items-center justify-center bg-whatsapp"
        [class]="iconClasses()"
        aria-hidden="true"
      >
        <app-svg-icon icon="whatsapp" viewBox="simpleIcons" [size]="iconSize()" color="white" />
      </span>
      <span class="flex items-center self-stretch whitespace-nowrap transition-colors" [class]="labelClasses()">
        {{ label() }}
        <span class="sr-only"> (se abre WhatsApp en una pestaña nueva)</span>
      </span>
    </a>
  `,
})
export class WhatsappButton {
  readonly href = input.required<string>();
  readonly label = input<string>(APP_SHARED_INFO.contact.whatsappCta);
  /** Nombre accesible completo cuando la etiqueta visible es corta, p. ej. 'Pedir' en cada tarjeta. */
  readonly ariaLabel = input<string>('');
  readonly variant = input<WhatsappButtonVariant>('block');
  readonly size = input<WhatsappButtonSize>('md');

  protected readonly linkClasses = computed(() =>
    this.variant() === 'pill'
      ? 'gap-2 rounded-full bg-marino py-1.5 pl-1.5 pr-4 hover:bg-marino-oscuro'
      : 'overflow-hidden rounded-[10px]',
  );

  protected readonly iconClasses = computed(() =>
    this.variant() === 'pill' ? 'size-8 rounded-full' : BLOCK_ICON[this.size()],
  );

  protected readonly labelClasses = computed(() =>
    this.variant() === 'pill'
      ? 'text-sm'
      : `bg-marino group-hover:bg-marino-oscuro ${BLOCK_LABEL[this.size()]}`,
  );

  protected readonly iconSize = computed(() =>
    this.variant() === 'pill' ? '18px' : ICON_SIZE[this.size()],
  );
}
