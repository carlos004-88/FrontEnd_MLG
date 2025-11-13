import { Component, Inject } from '@angular/core';
import { FormsModule, ReactiveFormsModule, UntypedFormControl, UntypedFormGroup } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { TiendaService } from '../../../Services/tienda.service';
import { CatTiendas } from '../../../Models/CatTiendas';
import { SweetService } from '../../../Services/sweet.service';
import { MatInputModule } from '@angular/material/input';
import { CatClientes } from '../../../Models/CatClientes';

@Component({
  selector: 'app-nueva-tienda',
  standalone: true,
  imports: [
    FormsModule,
    ReactiveFormsModule,
    MatInputModule,
    CommonModule
  ],
  templateUrl: './nueva-tienda.component.html',
  styleUrl: './nueva-tienda.component.css'
})
export class NuevaTiendaComponent {

  public objUsuario = new CatClientes();
  formGroupTienda = new UntypedFormGroup({
    idTienda: new UntypedFormControl({ value: 0, disabled: false }),
    sucursal: new UntypedFormControl({ value: '', disabled: false }),
    direccion: new UntypedFormControl({ value: '', disabled: false })
  });
  public IdTienda: number;
  public Title: string = '';
  public objModCatTiendas = new CatTiendas();
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: CatTiendas,
    private TiendaServicio: TiendaService,
    private sweet: SweetService,
    public dialogRef: MatDialogRef<NuevaTiendaComponent>
  ) {
    this.objUsuario = JSON.parse(localStorage.getItem('usuario')!);
    this.IdTienda = 0;
    if (data === null) {
      this.IdTienda = 0;
      this.Title = 'Agregar nueva tienda';
    } else {
      this.LLenarDatos(data);
      this.objModCatTiendas = data;
      this.IdTienda = data.idTienda;
      this.Title = 'Editar tienda';
    }
  }
  LLenarDatos(data: CatTiendas) {
    this.formGroupTienda.controls['idTienda'].setValue(data.idTienda);
    this.formGroupTienda.controls['sucursal'].setValue(data.sucursal);
    this.formGroupTienda.controls['direccion'].setValue(data.direccion);
  }

  Cerrar() {
    this.dialogRef.close();
  }
  Guardar() {
    if (this.formControlAddValid()) {
      this.objModCatTiendas = new CatTiendas();
      this.objModCatTiendas.direccion = this.formGroupTienda.controls['direccion'].value;
      this.objModCatTiendas.sucursal = this.formGroupTienda.controls['sucursal'].value;
      this.objModCatTiendas.idTienda = this.IdTienda
      this, this.objModCatTiendas.idUsuarioCreacion = this.objUsuario.idClientes;
      if (this.IdTienda == 0) {
        this.TiendaServicio.crearTienda(this.objModCatTiendas).subscribe({
          next: (data) => {
            if (data) {
              this.dialogRef.close({ success: true });
            } else {
              this.sweet.showSwalError("Ocurrió un problema!", "No se pudo realizar el guardado.");
            }
          }
        });
      } else {
        this.TiendaServicio.editarTienda(this.IdTienda, this.objModCatTiendas).subscribe({
          next: (data) => {
            if (data.isSuccess == true) {
              this.dialogRef.close({ success: true });
            } else {
              this.sweet.showSwalError("Ocurrió un problema!", "No se pudo realizar el guardado.");
            }
          }
        });
      }
    }
  }
  
  formControlAddValid(): boolean {
    let allValid = true;
    let forms;
    forms = [this.formGroupTienda];
    forms.forEach(form => {
      if (form.invalid) {
        form.markAllAsTouched();
        allValid = false;
      }
    });
    return allValid;
  }
}

