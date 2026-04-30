import { ChangeDetectionStrategy, Component, inject, signal, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SvgIconComponent } from '../../../../shared/icons/svg-icon.component';
import { FadeInUpDirective } from '../../../../shared/directives/fade-in-up.directive';
import { LandingFacade } from '../../data-access/landing.facade';
import { SeoService } from '../../../../core/services/seo.service';

@Component({
  selector: 'app-faq',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, SvgIconComponent, FadeInUpDirective],
  template: `
    <section id="faq" class="bg-crema py-16 sm:py-20 px-6 sm:px-8 lg:px-12">
      <div class="max-w-4xl mx-auto">
        <!-- Header -->
        <div class="text-center mb-16 sm:mb-20">
          <p appFadeInUp class="text-marron-suave text-xs sm:text-sm font-sans font-semibold uppercase tracking-widest mb-3" appFadeInUp>
            FAQ
          </p>
          <h2 appFadeInUp class="text-3xl sm:text-4xl font-serif font-bold text-marino mb-4">
            {{ faqData().title }}
          </h2>
          <p appFadeInUp class="text-marron-claro text-base max-w-2xl mx-auto leading-relaxed">
            {{ faqData().description }}
          </p>
        </div>

        <!-- Accordion -->
        <div class="space-y-4 sm:space-y-5">
          @for (item of faqData().items; track $index; let i = $index) {
            <div
              appFadeInUp
              [delay]="i * 50"
              class="bg-white rounded-lg border border-beige overflow-hidden hover:shadow-md transition-shadow duration-300"
            >
              <button
                type="button"
                (click)="toggle(i)"
                class="w-full flex items-start sm:items-center justify-between px-6 sm:px-8 py-5 sm:py-6 text-left hover:bg-crema/50 transition-colors duration-200"
                [attr.aria-expanded]="openIndex() === i"
                [attr.aria-controls]="'faq-answer-' + i"
              >
                <h3 class="text-sm sm:text-base lg:text-lg font-serif font-bold text-marino pr-4 flex-1">
                  {{ item.question }}
                </h3>
                <div class="flex-shrink-0 mt-1 sm:mt-0">
                  <app-svg-icon
                    icon="arrowDropDown"
                    size="24px"
                    [color]="'#F0781E'"
                    class="transition-transform duration-300"
                    [class.rotate-180]="openIndex() === i"
                    [attr.aria-hidden]="true"
                  />
                </div>
              </button>

              <!-- Answer -->
              <div
                class="grid transition-all duration-300 ease-in-out overflow-hidden"
                [class.grid-rows-[1fr]]="openIndex() === i"
                [class.grid-rows-[0fr]]="openIndex() !== i"
                [attr.id]="'faq-answer-' + i"
              >
                <div class="overflow-hidden">
                  <div class="px-6 sm:px-8 py-5 sm:py-6 border-t border-beige text-marron-claro text-sm sm:text-base leading-relaxed">
                    {{ item.answer }}
                  </div>
                </div>
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class Faq {
  private readonly landingFacade = inject(LandingFacade);
  private readonly seoService = inject(SeoService);
  
  readonly faqData = this.landingFacade.faq;
  openIndex = signal<number | null>(null);

  constructor() {
    effect(() => {
      const items = this.faqData().items;
      if (items && items.length > 0) {
        this.seoService.setFaqSchema(items);
      }
    });
  }

  toggle(index: number) {
    this.openIndex.set(this.openIndex() === index ? null : index);
  }
}
