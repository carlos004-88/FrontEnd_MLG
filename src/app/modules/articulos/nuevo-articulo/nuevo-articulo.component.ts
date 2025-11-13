import { Component, Inject, OnInit } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule, UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatInputModule } from '@angular/material/input';
import { CatArticulos } from '../../../Models/CatArticulos';
import { SweetService } from '../../../Services/sweet.service';
import { ArticulosService } from '../../../Services/articulos.service';

import { NgxMaskDirective } from 'ngx-mask';
import { CatTiendas } from '../../../Models/CatTiendas';
import { MatSelectModule } from '@angular/material/select';
import { TiendaService } from '../../../Services/tienda.service';
import { CatClientes } from '../../../Models/CatClientes';
@Component({
  selector: 'app-nuevo-articulo',
  standalone: true,
  imports: [
    FormsModule,
    ReactiveFormsModule,
    MatInputModule,
    CommonModule,
    NgxMaskDirective,
    MatSelectModule
  ],
  templateUrl: './nuevo-articulo.component.html',
  styleUrl: './nuevo-articulo.component.css'
})
export class NuevoArticuloComponent {
  formGroupArticulos = new UntypedFormGroup({
    idArticulos: new UntypedFormControl({ value: 0, disabled: false }),
    descripcion: new UntypedFormControl({ value: null, disabled: false }),
    codigo: new UntypedFormControl({ value: null, disabled: false }),    
    precio: new UntypedFormControl({ value: null, disabled: false }),
    stock: new UntypedFormControl({ value: null, disabled: false }),
    imagen: new UntypedFormControl({ value: null, disabled: false }),
    idTienda: new UntypedFormControl({ value: null, disabled: false }),
    foto: new FormControl<null | File>(null)
  });
  public IdArticulos: number;
  public Title: string = '';
  public objModCatArticulos = new CatArticulos();
  public listaTiendas: CatTiendas[] = [];
  public imagenBase64: string = '';
  public objUsuario = new CatClientes();
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private ArticulosServicio: ArticulosService,
    private sweet: SweetService,
    private TiendaServicio: TiendaService,
    public dialogRef: MatDialogRef<NuevoArticuloComponent>
  ) {
    
    this.objUsuario = JSON.parse(localStorage.getItem('usuario')!);
    this.cargarTienda();
    this.IdArticulos = 0;
    if (data === null) {
      this.IdArticulos = 0;
      this.Title = 'Agregar nuevo Articulo';
    } else {
      this.LLenarDatos(data);
      this.objModCatArticulos = data;
      this.IdArticulos = data.idArticulos;
      this.Title = 'Editar Articulo';
    }
  }
  LLenarDatos(data: CatArticulos) {
    this.formGroupArticulos.controls['idArticulos'].setValue(data.idArticulos);
    this.formGroupArticulos.controls['precio'].setValue(data.precio);
    this.formGroupArticulos.controls['descripcion'].setValue(data.descripcion);
    this.formGroupArticulos.controls['stock'].setValue(data.stock);
    this.formGroupArticulos.controls['imagen'].setValue(data.imagen);
    this.formGroupArticulos.controls['idTienda'].setValue(data.idTienda);
    this.formGroupArticulos.controls['codigo'].setValue(data.codigo);
    
    this.imagenBase64 = data.imagen;
  }

  Cerrar() {
    this.dialogRef.close();
  }
  Guardar() {
     if (this.formControlAddValid()) {
      this.objModCatArticulos = new CatArticulos();

      this.objModCatArticulos.descripcion = this.formGroupArticulos.controls['descripcion'].value;
      this.objModCatArticulos.precio = this.formGroupArticulos.controls['precio'].value;
      this.objModCatArticulos.stock = this.formGroupArticulos.controls['stock'].value;
      this.objModCatArticulos.imagen = this.formGroupArticulos.controls['imagen'].value;
      this.objModCatArticulos.idTienda = this.formGroupArticulos.controls['idTienda'].value;
      this.objModCatArticulos.codigo = this.formGroupArticulos.controls['codigo'].value;
      this.objModCatArticulos.idUsuarioCreacion = this.objUsuario.idClientes;
      
      this.objModCatArticulos.idArticulos = this.IdArticulos
      if (this.IdArticulos == 0) {
        this.ArticulosServicio.crearArticulos(this.objModCatArticulos).subscribe({
          next: (data) => {
            if (data.isSuccess == true) {
              this.dialogRef.close({ success: true });
            } else {
              this.sweet.showSwalError("Ocurrió un problema!", "No se pudo realizar el guardado.");
            }
          }
        });
      } else {
        this.ArticulosServicio.editarArticulos(this.IdArticulos, this.objModCatArticulos).subscribe({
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
  cargarTienda() {
    this.TiendaServicio.cargaTiendas().subscribe({
      next: (data) => {
        if (data.length > 0) {
          this.listaTiendas = data;
        }
      },
      error: (err) => {
        console.log(err.message);
      }
    });
  }

  ImagenSeleccionada(event: Event) {
    const input = event.target as HTMLInputElement;

    if (input.files && input.files.length > 0) {
      const archivo: File = input.files[0];
      this.toBase64(archivo).then((valor: string) => {this.imagenBase64 = valor; this.formGroupArticulos.controls['imagen'].setValue(valor); })
        .catch(error => console.error(error));

      this.formGroupArticulos.patchValue({ foto: archivo });

    }

  }
  toBase64(archivo: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(archivo);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });

  }

    formControlAddValid(): boolean {
    let allValid = true;
    let forms;
    forms = [this.formGroupArticulos];
    forms.forEach(form => {
      if (form.invalid) {
        form.markAllAsTouched();
        allValid = false;
      }
    });
    return allValid;
  }
}
