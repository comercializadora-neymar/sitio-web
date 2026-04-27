import { Component, input } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { APP_SHARED_INFO } from '../../../core/config/app-info';

@Component({
  selector: 'app-brand',
  standalone: true,
  imports: [NgOptimizedImage],
  template: `
    <div
      class="flex items-center gap-2 transition-all"
      [class]="isSmall() ? 'flex-row' : 'flex-col items-center'"
    >
      <div class="flex items-center gap-1.5">
        <img
          [ngSrc]="appInfo.brand.icono.url"
          [alt]="appInfo.brand.icono.ariaLabel"
          [width]="isSmall() ? 46 : 162"
          [height]="isSmall() ? 36 : 100"
          class="object-contain h-auto"
          [class]="isSmall() ? 'w-16' : 'w-28 sm:w-32'"
        />

        <div class="flex flex-col justify-center">
          <span
            class="font-display font-bold tracking-wider uppercase leading-none"
            [class]="isSmall() ? 'text-[0.6rem] ml-0.5 text-marino' : 'text-[0.95rem] sm:text-[1rem] ml-2'"
          >
            {{ appInfo.brand.subName }}
          </span>

          <span
            class="font-display font-bold leading-tight"
            [class]="
              isSmall() ? 'text-[1.8rem]' : 'text-[3rem] sm:text-[3.2rem] mb-2'
            "
          >
            {{ appInfo.brand.name }}
          </span>

          @if (!isSmall()) {
            <span
              class="font-display font-semibold text-[0.7rem] sm:text-[0.75rem] text-naranja uppercase tracking-[2px] ml-2"
            >
              {{ appInfo.brand.description }}
            </span>
          }
        </div>
      </div>

      @if (!isSmall()) {
        <div class="w-full text-center mt-3">
          <hr
            class="border-0 h-0.5 bg-linear-to-r from-transparent via-white to-transparent mb-2"
          />
          <div class="font-body italic text-crema/80 text-[0.75rem] sm:text-[0.8rem]">
            {{ appInfo.brand.slogan }}
          </div>
        </div>
      }
    </div>
  `,
})
export class Brand {
  readonly appInfo = APP_SHARED_INFO;
  isSmall = input(false);
}
