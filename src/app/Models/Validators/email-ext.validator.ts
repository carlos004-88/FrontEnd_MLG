import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function customEmailExtValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const email = control.value;
    if (!email) {
      return null; // No error if the field is empty, handled by other validators
    }

    // Dividir el dominio por puntos después del @
    const domainParts = email.split('@')[1]?.split('.');
    if (domainParts?.length > 3) { // 1 para el dominio principal, 2 para los subdominios
      return { tooManySegments: true };
    }

    return null; // Si todo está bien, no hay errores
  };
}
