import { CopPricePipe } from './cop-price.pipe';

describe('CopPricePipe', () => {
  const pipe = new CopPricePipe();

  it('should format a number as COP', () => {
    expect(pipe.transform(24000)).toBe('$24.000');
  });

  it('should return an empty string for null or undefined', () => {
    expect(pipe.transform(null)).toBe('');
    expect(pipe.transform(undefined)).toBe('');
  });
});
