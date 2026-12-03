import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { WhatsappService } from '../../../core/services/whatsapp.service';
import { WhatsappButton } from '../../../shared/components/whatsapp-button/whatsapp-button';

/** Tarjeta amarilla "¿Tienes dudas?" de las páginas informativas. */
@Component({
  selector: 'app-info-help-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [WhatsappButton],
  host: { class: 'block' },
  template: `
    <aside
      class="flex flex-col items-start gap-3.5 rounded-2xl bg-v-amarillo p-6 font-archivo text-v-tinta"
      aria-labelledby="info-dudas-titulo"
    >
      <h2 id="info-dudas-titulo" class="text-[1.75rem] leading-none font-black tracking-[-0.035em]">
        ¿Tienes dudas?
      </h2>
      <p class="text-[0.9375rem] leading-[1.45]">
        Escríbenos y te respondemos por WhatsApp en horario de atención.
      </p>
      <app-whatsapp-button [href]="link" label="Escribir por WhatsApp" />
    </aside>
  `,
})
export class InfoHelpCard {
  protected readonly link = inject(WhatsappService).getLink();
}
