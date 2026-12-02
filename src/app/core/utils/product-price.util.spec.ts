import { Product } from '../models/product.model';
import { formatCop, lowestPricePerKg } from './product-price.util';

describe('product-price.util', () => {
  describe('formatCop', () => {
    it('should add thousands separators with dots', () => {
      expect(formatCop(12000)).toBe('$12.000');
      expect(formatCop(1250000)).toBe('$1.250.000');
    });

    it('should not add separators to small values', () => {
      expect(formatCop(800)).toBe('$800');
    });

    it('should round decimals', () => {
      expect(formatCop(9999.6)).toBe('$10.000');
    });
  });

  describe('lowestPricePerKg', () => {
    const base: Product = {
      name: 'Bocachico',
      description: '',
      image: '',
      weight: '',
      season: '',
      price: 16000,
      availability: 'En Stock',
    };

    it('should return the smallest size price', () => {
      const product: Product = {
        ...base,
        sizes: [
          { label: 'Pequeño', weightRange: '150–250 g', pricePerKg: 12000 },
          { label: 'Mediano', weightRange: '250–400 g', pricePerKg: 14000 },
          { label: 'Grande', weightRange: '400–600 g', pricePerKg: 16000 },
        ],
      };
      expect(lowestPricePerKg(product)).toBe(12000);
    });

    it('should fall back to price when there are no sizes', () => {
      expect(lowestPricePerKg(base)).toBe(16000);
    });
  });
});
