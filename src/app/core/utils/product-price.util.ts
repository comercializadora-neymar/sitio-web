import { Product } from '../models/product.model';

/** Formatea un valor en pesos colombianos sin decimales: 12000 → '$12.000'. */
export function formatCop(value: number): string {
  const rounded = Math.round(value);
  const sign = rounded < 0 ? '-' : '';
  const digits = String(Math.abs(rounded)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `${sign}$${digits}`;
}

/**
 * Precio por kilo más bajo del producto (talla más pequeña).
 * Si el producto no tiene tallas, usa `price`.
 */
export function lowestPricePerKg(product: Product): number {
  if (!product.sizes?.length) {
    return product.price;
  }
  return Math.min(...product.sizes.map((size) => size.pricePerKg));
}
