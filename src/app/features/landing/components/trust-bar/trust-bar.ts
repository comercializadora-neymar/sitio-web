import {
  Component,
  ChangeDetectionStrategy,
  inject,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { LandingFacade } from '../../data-access/landing.facade';
import { FadeInUpDirective } from '../../../../shared/directives/fade-in-up.directive';

@Component({
  selector: 'app-trust-bar',
  standalone: true,
  imports: [CommonModule, FadeInUpDirective],
  template: `
    <section
      class="bg-crema py-12 px-6 sm:px-2 lg:px-12"
    >
      <div class="max-w-7xl mx-auto">
        <div
          class="grid grid-cols-2 md:grid-cols-4 text-center gap-4 md:gap-0"
        >
          @for (item of trustBar().items; track item.value; let i = $index) {
            <div [delay]="i * 200" appFadeInUp class="flex flex-col items-center justify-center px-2 md:px-4 lg:px-6 py-4 md:py-0"
              [class.md:border-l]="i > 0"
              [class.md:border-beige]="i > 0"
            >
              <div class="text-3xl lg:text-4xl font-serif font-bold text-marino mb-2 whitespace-nowrap">
                {{ item.value }}
              </div>
              <div class="text-xs xl:text-sm font-sans font-semibold uppercase tracking-widest text-marron-suave leading-tight">
                {{ item.label }}
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TrustBarComponent {
  private readonly facade = inject(LandingFacade);
  trustBar = this.facade.trustBar;
}
