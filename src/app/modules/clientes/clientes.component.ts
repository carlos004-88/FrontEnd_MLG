import { Component, Inject, OnInit } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule, UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatInputModule } from '@angular/material/input';
import { MatCheckbox, MatCheckboxModule } from '@angular/material/checkbox';
import { customEmailExtValidator } from '../../Models/Validators/email-ext.validator';
import { SweetService } from '../../Services/sweet.service';
import { CatClientes } from '../../Models/CatClientes';
import { ClientesService } from '../../Services/clientes.service';
import { MatIconModule } from '@angular/material/icon';
import { AdminLayoutComponent } from '../../shared/layouts/admin-layout/admin-layout.component';

@Component({
  selector: 'app-clientes',
  standalone: true,
  imports: [
    FormsModule,
    ReactiveFormsModule,
    MatInputModule,
    CommonModule,
    MatCheckboxModule,
    MatIconModule
  ],
  templateUrl: './clientes.component.html',
  styleUrl: './clientes.component.css'
})
export class ClientesComponent {
  formGroupClientes = new UntypedFormGroup({
    correo: new UntypedFormControl({ value: null, disabled: false }, [Validators.required, Validators.maxLength(100), Validators.email, customEmailExtValidator()]),
    password: new UntypedFormControl({ value: null, disabled: true }, [Validators.required]),
    confirmarPassword: new UntypedFormControl({ value: null, disabled: true }, [Validators.required]),
    nombre: new UntypedFormControl({ value: null, disabled: false }, [Validators.required]),
    apellidoPaterno: new UntypedFormControl({ value: null, disabled: false }, [Validators.required]),
    apellidoMaterno: new UntypedFormControl({ value: null, disabled: false }, [Validators.required]),
    direccion: new UntypedFormControl({ value: null, disabled: false }, [Validators.required]),
    cambiarPass: new UntypedFormControl({ value: false, disabled: false }, [Validators.required]),

  });
  public IdCliente: number = 1;
  public objModCatClientes = new CatClientes();
  
  public hide = true;
  public hideConfirm = true
  constructor(
    private sweet: SweetService,
    private ClientesServicio: ClientesService,
        private AdminLay: AdminLayoutComponent
  ) {
    this.AdminLay.getTitulosNavBar();
    this.cargarClientes();
  }

  cargarClientes() {
    this.ClientesServicio.cargarClientesID(this.IdCliente).subscribe({
      next: (data) => {
        if (data) {
          this.LLenarDatos(data);
        }
      },
      error: (err) => {
        console.log(err.message);
      }
    });
  }

  LLenarDatos(data: CatClientes) {
    this.formGroupClientes.controls['nombre'].setValue(data.nombre);
    this.formGroupClientes.controls['apellidoPaterno'].setValue(data.apellidoPaterno);
    this.formGroupClientes.controls['apellidoMaterno'].setValue(data.apellidoMaterno);
    this.formGroupClientes.controls['direccion'].setValue(data.direccion);
    this.formGroupClientes.controls['correo'].setValue(data.correo);
    this.formGroupClientes.controls['password'].setValue(data.password);
  }

  Guardar() {
    if (this.formControlAddValid()) {
      const password = this.formGroupClientes.controls['password'].value;
      const confirmarPass = this.formGroupClientes.controls['confirmarPassword'].value;
      const cambiarPasswords = this.formGroupClientes.controls['cambiarPass'].value;
      this.objModCatClientes.idClientes = this.IdCliente
      this.objModCatClientes.nombre = this.formGroupClientes.controls['nombre'].value;
      this.objModCatClientes.apellidoPaterno = this.formGroupClientes.controls['apellidoPaterno'].value;
      this.objModCatClientes.apellidoMaterno = this.formGroupClientes.controls['apellidoMaterno'].value;
      this.objModCatClientes.direccion = this.formGroupClientes.controls['direccion'].value;
      this.objModCatClientes.password = password;
      this.objModCatClientes.correo = this.formGroupClientes.controls['correo'].value;

      if (password != confirmarPass && cambiarPasswords) {
        this.sweet.showWarning("Las contraseñas no coinciden");
      } else {
        this.ClientesServicio.editaroClientes(this.IdCliente, this.objModCatClientes).subscribe({
          next: (data) => {
            if (data.isSuccess == true) {
              this.formGroupClientes.controls['cambiarPass'].setValue(false);
              this.formGroupClientes.controls['confirmarPassword'].setValue('');
              this.sweet.showSwalExito("Proceso realizado", "¡Datos guardados correctamente!");
            } else {
              this.sweet.showSwalError("Ocurrió un problema!", "No se pudo realizar el guardado.");
            }
          }
        });
      }
    }
  }

  cambiarPassword(evento: boolean) {
    if (evento) {
      this.formGroupClientes.controls["password"].enable();
      this.formGroupClientes.controls["confirmarPassword"].enable();
    } else {
      this.formGroupClientes.controls['password'].setValue(this.objModCatClientes.password);
      this.formGroupClientes.controls['confirmarPassword'].setValue('');
      this.formGroupClientes.controls["password"].disable();
      this.formGroupClientes.controls["confirmarPassword"].disable();
    }

  }
  formControlAddValid(): boolean {
    let allValid = true;
    let forms;
    forms = [this.formGroupClientes];
    forms.forEach(form => {
      if (form.invalid) {
        form.markAllAsTouched();
        allValid = false;
      }
    });
    return allValid;
  }

}
