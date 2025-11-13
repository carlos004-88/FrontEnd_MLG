import { Injectable, ɵConsole } from '@angular/core';
import swal from 'sweetalert2';
declare var $: any;

@Injectable({
  providedIn: 'root'
})
export class SweetService {
  noop = () => {};
  constructor() { }
  async showSwalError(titulo: string, mensajeError: string) {
    try {
      return await swal.fire({
        title: titulo,
        text: mensajeError,
        confirmButtonText: "Aceptar",
        buttonsStyling: true,
        icon: 'error'
      });
    } catch (result) {
      return this.noop();
    }
  }
    async showSwalExito(titulo: string, mensajeError: string) {
    try {
      return await swal.fire({
        title: titulo,
        html: `<div style="font-size: 15px; font-family: 'Inter', sans-serif; color:#000000;">${mensajeError}</div>`,
        text: mensajeError,
        buttonsStyling: true,
        confirmButtonText: "Aceptar",     
        icon: 'success'
      });
    } catch (result) {
      return this.noop();
    }
  }

  async showWarning(mensaje: string) {
    try {
      return await swal.fire({
        text: '',
        html: mensaje,
        showConfirmButton: true,
        showCancelButton: false,
        customClass: {
          confirmButton: 'confirmBtnClass'
        },
        icon: 'warning',
      });
    } catch (result) {
      return this.noop();
    }
  }
}
