import { Component } from '@angular/core'; 
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { Router } from "@angular/router";
import { MatDialog } from '@angular/material/dialog';
import { SweetService } from '../../Services/sweet.service';
import swal from 'sweetalert2';
import { CatArticulos } from '../../Models/CatArticulos';
import { ArticulosService } from '../../Services/articulos.service';
import { NuevoArticuloComponent } from './nuevo-articulo/nuevo-articulo.component';
import { AdminLayoutComponent } from '../../shared/layouts/admin-layout/admin-layout.component';
@Component({
  selector: 'app-articulos',
  standalone: true,
  imports: [MatCardModule, MatTableModule, MatIconModule, MatButtonModule,CommonModule],
  templateUrl: './articulos.component.html',
  styleUrl: './articulos.component.scss'
})
export class ArticulosComponent {

 sweet3 = swal;
  public listaArticulos: CatArticulos[] = [];
  dataSource = new MatTableDataSource();
  public displayedColumns: string[] = ['sucursal','descripcion', 'precio', 'stock','codigo', 'accion'];

  constructor(
    private router: Router,
    private ArticulosServicio: ArticulosService,
    public dialog: MatDialog,
    private sweet: SweetService,
    private AdminLay: AdminLayoutComponent
  ) {
    this.AdminLay.getTitulosNavBar();
    this.cargarArticulos();
  }
  cargarArticulos() {
    this.dataSource = new MatTableDataSource()
    this.ArticulosServicio.cargaArticulos().subscribe({
      next: (data) => {
        if (data.length > 0) {
          this.dataSource = new MatTableDataSource(
            this.addTableRowExpanded(data)
          );
          this.listaArticulos = data;
        }
      },
      error: (err) => {
        console.log(err.message);
      }
    });
  }
  addTableRowExpanded(data: Array<any>) {
    return data.map((x) => {
      let detail = [
        {
        },
      ];
      return Object.assign(x, {
        detail: detail,
        isExpanded: true,
      });
    });
  }

  NuevaArticulos() {
    const dialogRef = this.dialog.open(NuevoArticuloComponent, {
      width: '1000px', disableClose: true,
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        if (result.success) {
          this.sweet.showSwalExito("Proceso realizado", "¡Datos guardados correctamente!");
          this.cargarArticulos();
        } else {
          this.sweet.showSwalError("Ocurrió un problema!", "No se pudo realizar el guardado.");
        }
      }
    });
  }
  
  EditarArticulos(objArticulos: CatArticulos) {
    const dialogRef = this.dialog.open(NuevoArticuloComponent, {
      width: '900px', disableClose: true,
      data: objArticulos
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        if (result.success) {
          this.sweet.showSwalExito("Proceso realizado", "¡Datos guardados correctamente!");
          this.cargarArticulos();
        } else {
          this.sweet.showSwalError("Ocurrió un problema!", "No se pudo realizar el guardado.");
        }
      }
    });
  }

  EliminarArticulos(IdArticulos: number) {
      this.ArticulosServicio.EliminarArticulos(IdArticulos).subscribe({
        next: (data) => {
          if (data.isSuccess) {
             this.sweet.showSwalExito("Proceso realizado", "¡Datos eliminados correctamente!");
            this.cargarArticulos();
          } else {            
          this.sweet.showSwalError("Ocurrió un problema!", "No se pudo eliminar el registro.");
          }
        },
        error: (err) => {
          console.log(err.message);
        }
      });
    } 

    ConfirmarEliminar(objArticulos: CatArticulos) {
    this.sweet3.fire({
      text: '',
      html: 'Desea Eliminar el articulo ' + objArticulos.descripcion,
      showConfirmButton: true,
      showCancelButton: true,
      confirmButtonText: "Aceptar",
      cancelButtonText: "Cancelar",
      customClass: {
        confirmButton: 'confirmBtnClass'
      },
      icon: 'warning',
      width: '516px'
    }).then((result) => {
      if(result.isConfirmed){
         this.EliminarArticulos(objArticulos.idArticulos);
         
      }
    })
  }
}

