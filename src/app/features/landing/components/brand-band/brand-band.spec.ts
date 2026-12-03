import { TestBed } from '@angular/core/testing';
import { BrandBand } from './brand-band';
import { APP_SHARED_INFO } from '../../../../core/config/app-info';

describe('BrandBand', () => {
  it('should show the full brand and the slogan', async () => {
    await TestBed.configureTestingModule({ imports: [BrandBand] }).compileComponents();
    const fixture = TestBed.createComponent(BrandBand);
    fixture.detectChanges();
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';

    expect(text).toContain(APP_SHARED_INFO.brand.subName);
    expect(text).toContain(APP_SHARED_INFO.brand.name);
    expect(text).toContain(APP_SHARED_INFO.brand.slogan);
  });
});
