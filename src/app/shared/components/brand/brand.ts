import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { APP_SHARED_INFO } from '../../../core/config/app-info';

/**
 * Marca de la comercializadora: logo + "COMERCIALIZADORA" sobre "Neymar".
 * - Pequeña (`isSmall`): navegación.
 * - Grande: banda de marca, con "PESCA & DISTRIBUCIÓN" en dorado.
 */
@Component({
  selector: 'app-brand',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgOptimizedImage],
  template: `
    @if (isSmall()) {
      <div class="flex items-center gap-1.5">
        <img
          [ngSrc]="appInfo.brand.icono.responsiveBase"
          ngSrcset="96w, 192w"
          sizes="46px"
          [loaderParams]="{ fallbackWidth: 96 }"
          alt=""
          width="46"
          height="36"
          loading="eager"
          class="h-9 w-[2.875rem] object-contain"
        />
        <span class="flex flex-col items-center font-archivo text-marino">
          <span class="text-[0.5625rem] leading-none font-extrabold tracking-[0.08em] uppercase">
            {{ appInfo.brand.subName }}
          </span>
          <span class="text-[1.625rem] leading-none font-black tracking-[-0.04em]">
            {{ appInfo.brand.name }}
          </span>
        </span>
      </div>
    } @else {
      <div class="flex flex-col items-center gap-3.5 sm:flex-row">
        <img
          [ngSrc]="appInfo.brand.icono.responsiveBase"
          ngSrcset="192w, 324w"
          sizes="(min-width: 640px) 162px, 120px"
          [loaderParams]="{ fallbackWidth: 324 }"
          alt=""
          width="162"
          height="126"
          class="h-auto w-30 object-contain sm:w-40.5"
        />
        <span class="flex flex-col items-center font-archivo text-marino">
          <span
            class="text-[0.8125rem] leading-none font-extrabold tracking-[0.15em] uppercase sm:text-[1.0625rem]"
          >
            {{ appInfo.brand.subName }}
          </span>
          <span
            class="mt-0.5 text-5xl leading-none font-black tracking-[-0.02em] sm:text-[4rem]"
          >
            {{ appInfo.brand.name }}
          </span>
          <span
            class="mt-3 text-center text-xs font-bold tracking-[0.17em] text-dorado uppercase"
          >
            {{ appInfo.brand.description }}
          </span>
        </span>
      </div>
    }
  `,
})
export class Brand {
  readonly appInfo = APP_SHARED_INFO;
  readonly isSmall = input(false);
}
