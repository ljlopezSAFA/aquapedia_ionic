import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TarjetaFamiliaComponent } from './tarjeta-familia.component';

describe('TarjetaFamiliaComponent', () => {
  let component: TarjetaFamiliaComponent;
  let fixture: ComponentFixture<TarjetaFamiliaComponent>;

  beforeEach(() => {
    fixture = TestBed.createComponent(TarjetaFamiliaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
