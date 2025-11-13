import { Component, Inject, OnInit } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule, UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatInputModule } from '@angular/material/input';
import { MatCheckbox, MatCheckboxModule } from '@angular/material/checkbox'; 
import { MatIconModule } from '@angular/material/icon';
import { customEmailExtValidator } from '../../../../Models/Validators/email-ext.validator';
import { CatClientes } from '../../../../Models/CatClientes';
import { SweetService } from '../../../../Services/sweet.service';
import { ClientesService } from '../../../../Services/clientes.service';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-nuevo-usuario',
  standalone: true,
  imports: [  
    FormsModule,
    ReactiveFormsModule,
    MatInputModule,
    CommonModule,
    MatCheckboxModule,
    MatIconModule],
  templateUrl: './nuevo-usuario.component.html',
  styleUrl: './nuevo-usuario.component.css'
})
export class NuevoUsuarioComponent {

formGroupClientes = new UntypedFormGroup({
    correo: new UntypedFormControl({ value: null, disabled: false }, [Validators.required, Validators.maxLength(100), Validators.email, customEmailExtValidator()]),
    password: new UntypedFormControl({ value: null, disabled: false }, [Validators.required]),
    confirmarPassword: new UntypedFormControl({ value: null, disabled: false }, [Validators.required]),
    nombre: new UntypedFormControl({ value: null, disabled: false }, [Validators.required]),
    apellidoPaterno: new UntypedFormControl({ value: null, disabled: false }, [Validators.required]),
    apellidoMaterno: new UntypedFormControl({ value: null, disabled: false }, [Validators.required]),
    direccion: new UntypedFormControl({ value: null, disabled: false }, [Validators.required])

  });
  public objModCatClientes = new CatClientes();
  
  public hide = true;
  public hideConfirm = true
  constructor(
    private sweet: SweetService,
    private ClientesServicio: ClientesService,
    public dialogRef: MatDialogRef<NuevoUsuarioComponent>
  ) { 
  }

  Guardar() {
    if (this.formControlAddValid()) {
      const password = this.formGroupClientes.controls['password'].value;
      const confirmarPass = this.formGroupClientes.controls['confirmarPassword'].value;
      this.objModCatClientes.nombre = this.formGroupClientes.controls['nombre'].value;
      this.objModCatClientes.apellidoPaterno = this.formGroupClientes.controls['apellidoPaterno'].value;
      this.objModCatClientes.apellidoMaterno = this.formGroupClientes.controls['apellidoMaterno'].value;
      this.objModCatClientes.direccion = this.formGroupClientes.controls['direccion'].value;
      this.objModCatClientes.password = password;
      this.objModCatClientes.correo = this.formGroupClientes.controls['correo'].value;

      if (password != confirmarPass) {
        this.sweet.showWarning("Las contraseñas no coinciden");
      } else {
        this.ClientesServicio.crearClientes(this.objModCatClientes).subscribe({
          next: (data: { isSuccess: boolean; }) => {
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
    forms = [this.formGroupClientes];
    forms.forEach(form => {
      if (form.invalid) {
        form.markAllAsTouched();
        allValid = false;
      }
    });
    return allValid;
  }
   Cerrar() {
    this.dialogRef.close();
  }

} 
