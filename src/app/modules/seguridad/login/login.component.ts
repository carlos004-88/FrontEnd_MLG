import { Component, Injectable, OnInit } from '@angular/core';
import { FormsModule, ReactiveFormsModule, UntypedFormBuilder, UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

import swal from "sweetalert2";
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { NuevoUsuarioComponent } from './nuevo-usuario/nuevo-usuario.component';
import { MatDialog } from '@angular/material/dialog';
import { SweetService } from '../../../Services/sweet.service';
import { ClientesService } from '../../../Services/clientes.service';
import { CatClientes } from '../../../Models/CatClientes';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    RouterModule,
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  formGroup = new UntypedFormGroup({
    correo: new UntypedFormControl({ value: null, disabled: false }, [Validators.required]),
    password: new UntypedFormControl({ value: null, disabled: false }, [Validators.required]),


  });
  hide = true;
  submitted = false;
  private objUsuario = new CatClientes();
  constructor(
    private router: Router,
    public dialog: MatDialog,
    private sweet: SweetService,
    private ClientesServicio: ClientesService
  ) {
  }
  async onSubmit() {
    if (this.formControlAddValid()) {
      const correo = this.formGroup.controls['correo'].value;
      const password = this.formGroup.controls['password'].value;
      this.ClientesServicio.Login(correo, password).subscribe({
        next: (data) => {
          if (data) {
            this.objUsuario = data;
             
            localStorage.setItem('usuario', JSON.stringify(this.objUsuario));
            this.router.navigate([`/Inicio`]);
          }
        },
        error: (err) => {
          this.sweet.showWarning("Usuario o contraseña incorrecta, favor de intentarlo nuevamente");
        }
      });
    }

  }

  NuevoCliente() {
    const dialogRef = this.dialog.open(NuevoUsuarioComponent, {
      width: '1000px', disableClose: true,
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        if (result.success) {
          this.sweet.showSwalExito("Proceso realizado", "¡Datos guardados correctamente!");
        } else {
          this.sweet.showSwalError("Ocurrió un problema!", "No se pudo realizar el guardado.");
        }
      }
    });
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
