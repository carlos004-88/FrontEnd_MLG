import { Component, Inject } from '@angular/core';
import { FormsModule, ReactiveFormsModule, UntypedFormControl, UntypedFormGroup } from '@angular/forms';
import { MatFormField, MatLabel } from "@angular/material/form-field";
import { RelArticuloCliente } from '../../../../Models/RelArticuloCliente';
import { RelArticuloClienteService } from '../../../../Services/rel-articulo-cliente.service';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { SweetService } from '../../../../Services/sweet.service';
import { CatArticulos } from '../../../../Models/CatArticulos';
import { MatInputModule } from '@angular/material/input';
import { CommonModule } from '@angular/common';
import { NgxMaskDirective } from 'ngx-mask';
import { CatClientes } from '../../../../Models/CatClientes';

@Component({
  selector: 'app-agregar-articulo',
  standalone: true,
  imports: [
    MatFormField,
    MatLabel,
    FormsModule,
    ReactiveFormsModule,
    MatInputModule,
    CommonModule,
    NgxMaskDirective],
  templateUrl: './agregar-articulo.component.html',
  styleUrl: './agregar-articulo.component.css'
})
export class AgregarArticuloComponent {
  public objUsuario  = new CatClientes();
  formGroup = new UntypedFormGroup({
    idRelArticuloCliiente: new UntypedFormControl({ value: 0, disabled: true }),
    descripcion: new UntypedFormControl({ value: null, disabled: true }),
    codigo: new UntypedFormControl({ value: null, disabled: true }),
    stock: new UntypedFormControl({ value: null, disabled: true }),
    precio: new UntypedFormControl({ value: null, disabled: true }),
    cantidad: new UntypedFormControl({ value: null, disabled: false }),
    totalPrecio: new UntypedFormControl({ value: null, disabled: true }),
    idArticulo: new UntypedFormControl({ value: null, disabled: true })
  });
  public Title: string = '';
  public objRelArticuloCliente = new RelArticuloCliente();
  public objCatArticulos = new CatArticulos();
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: CatArticulos,
    private relArticuloClienteService: RelArticuloClienteService,
    private sweet: SweetService,
    public dialogRef: MatDialogRef<AgregarArticuloComponent>
  ) {
    this.objUsuario = JSON.parse(localStorage.getItem('usuario')!);
    if (data != null) {
      this.LLenarDatos(data);
      this.objCatArticulos = data;
    }
  }
  LLenarDatos(data: CatArticulos) {
    this.formGroup.controls['descripcion'].setValue(data.descripcion);
    this.formGroup.controls['codigo'].setValue(data.codigo);
    this.formGroup.controls['stock'].setValue(data.stock);
    this.formGroup.controls['precio'].setValue(data.precio);
    this.formGroup.controls['idArticulo'].setValue(data.idArticulos);
  }

  Cerrar() {
    this.dialogRef.close();
  }
  Guardar() {
    if (this.formControlAddValid()) {
      this.objRelArticuloCliente = new RelArticuloCliente();
      this.objRelArticuloCliente.cantidad = this.formGroup.controls['cantidad'].value;
      this.objRelArticuloCliente.totalPrecio = this.formGroup.controls['totalPrecio'].value;
      this.objRelArticuloCliente.idCatArticulo = this.formGroup.controls['idArticulo'].value;
      this.objRelArticuloCliente.idCatCliente = this.objUsuario.idClientes;
      

      this.relArticuloClienteService.crearArticuloCliente(this.objRelArticuloCliente).subscribe({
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
  totalPrecio() {
    const precio = this.formGroup.controls['precio'].value;
    const cantidad = this.formGroup.controls['cantidad'].value;
    const stock = this.formGroup.controls['stock'].value;

    if (cantidad <= stock) {
      if (cantidad > 0) {
        const total = precio * cantidad;
        this.formGroup.controls['totalPrecio'].setValue(total.toFixed(2));
      }
    }
  }
  formControlAddValid(): boolean {
    let allValid = true;
    let forms;
    forms = [this.formGroup];
    forms.forEach(form => {
      if (form.invalid) {
        form.markAllAsTouched();
        allValid = false;
      }
    });
    return allValid;
  }
}
