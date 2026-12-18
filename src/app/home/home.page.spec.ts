import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { HomePage } from './home.page';

describe('HomePage', () => {
  let component: HomePage;
  let fixture: ComponentFixture<HomePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(HomePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('crea la página', () => {
    expect(component).toBeTruthy();
  });

  // 1. PRUEBAS DE mayorDeEdad
  describe('Comprobar si es mayor de edad -> mayorDeEdad', () => {

    it('Rechaza edades menores de 18', () => {
      expect(component.mayorDeEdad(17)).toBe(false);
    });

    it('Acepta la edad límite de 18', () => {
      expect(component.mayorDeEdad(18)).toBe(true);
    });

    it('Acepta edades mayores de 18', () => {
      expect(component.mayorDeEdad(25)).toBe(true);
    });

  });

  // 2. PRUEBAS DE calcularEdad
  describe('Calcular edad -> calcularEdad', () => {

    it('Devuelve la edad a partir del año de nacimiento', () => {
      const añoActual = new Date().getFullYear();

      expect(component.calcularEdad(añoActual - 20)).toBe(20);
    });

    it('Permite usar la edad calculada para comprobar la mayoría de edad', () => {
      const añoActual = new Date().getFullYear();

      const edad = component.calcularEdad(añoActual - 20);

      expect(component.mayorDeEdad(edad)).toBe(true);
    });

  });

  // 3. PRUEBAS DE esMayorDeEdadPorAño
  describe('Comprobar mayoría de edad por año -> esMayorDeEdadPorAño', () => {

    it('Devuelve true cuando la persona es mayor de edad', () => {
      const añoActual = new Date().getFullYear();

      expect(component.esMayorDeEdadPorAño(añoActual - 20)).toBe(true);
    });

    it('Calcula la edad y utiliza el resultado para comprobar la mayoría de edad', () => {
      const calcularEdadSpy = vi.spyOn(component, 'calcularEdad')
        .mockReturnValue(20);

      const mayorDeEdadSpy = vi.spyOn(component, 'mayorDeEdad')
        .mockReturnValue(true);

      expect(component.esMayorDeEdadPorAño(2000)).toBe(true);

      expect(calcularEdadSpy).toHaveBeenCalledWith(2000);
      expect(mayorDeEdadSpy).toHaveBeenCalledWith(20);
    });
  });
});