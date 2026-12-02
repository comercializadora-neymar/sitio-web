import { Pipe, PipeTransform } from '@angular/core';
import { formatCop } from '../../core/utils/product-price.util';

/** Muestra un número como precio en pesos colombianos: `{{ 12000 | copPrice }}` → '$12.000'. */
@Pipe({ name: 'copPrice' })
export class CopPricePipe implements PipeTransform {
  transform(value: number | null | undefined): string {
    return value == null ? '' : formatCop(value);
  }
}
