import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Brand } from '../../../../shared/components/brand/brand';
import { APP_SHARED_INFO } from '../../../../core/config/app-info';

/** Banda de marca antes del pie: la marca en grande y el lema en marino. */
@Component({
  selector: 'app-brand-band',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Brand],
  host: { class: 'block' },
  template: `
    <section
      class="bg-white px-5 py-14 lg:py-27.5"
      [attr.aria-label]="brand.subName + ' ' + brand.name"
    >
      <div class="mx-auto flex max-w-324 flex-col items-center gap-4 lg:gap-7">
        <app-brand [isBand]="true" />
        <p
          class="text-center font-archivo text-lg font-medium text-marino italic lg:text-[1.625rem]"
        >
          {{ brand.slogan }}
        </p>
      </div>
    </section>
  `,
})
export class BrandBand {
  protected readonly brand = APP_SHARED_INFO.brand;
}
