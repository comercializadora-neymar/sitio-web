import { responsiveImageLoader } from './image-loader';

describe('responsiveImageLoader', () => {
  it('should return paths with an extension unchanged', () => {
    expect(responsiveImageLoader({ src: '/product-bagre.webp', width: 480 })).toBe(
      '/product-bagre.webp',
    );
  });

  it('should append the requested width to responsive base paths', () => {
    expect(responsiveImageLoader({ src: '/productos/bagre', width: 480 })).toBe(
      '/productos/bagre-480.webp',
    );
  });

  it('should use the default width when no width is requested', () => {
    expect(responsiveImageLoader({ src: '/productos/bagre' })).toBe('/productos/bagre-800.webp');
  });

  it('should use loaderParams.fallbackWidth when provided', () => {
    expect(
      responsiveImageLoader({ src: '/marca/logo', loaderParams: { fallbackWidth: 192 } }),
    ).toBe('/marca/logo-192.webp');
  });
});
