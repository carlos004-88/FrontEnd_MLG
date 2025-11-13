import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ArticulosService } from '../../../Services/articulos.service';
import { MatDialog } from '@angular/material/dialog';
import { SweetService } from '../../../Services/sweet.service';
import { AdminLayoutComponent } from '../../../shared/layouts/admin-layout/admin-layout.component';
import { CatArticulos } from '../../../Models/CatArticulos';
import swal from 'sweetalert2';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { AgregarArticuloComponent } from './agregar-articulo/agregar-articulo.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-seleccionar-articulos',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatTableModule, MatIconModule, MatButtonModule],
  templateUrl: './seleccionar-articulos.component.html',
  styleUrl: './seleccionar-articulos.component.css'
})
export class SeleccionarArticulosComponent {

  public imagenBase64: string = '';
  sweet3 = swal;
  public listaArticulos: CatArticulos[] = [];
  dataSource = new MatTableDataSource();
  IdTienda: number = 0;
  public displayedColumns: string[] = ['imagen', 'codigo', 'descripcion', 'precio', 'stock', 'accion'];
  constructor(
    private router: Router,
    private ArticulosServicio: ArticulosService,
    public dialog: MatDialog,
    private sweet: SweetService,
    private AdminLay: AdminLayoutComponent
  ) {
    this.IdTienda = Number(localStorage.getItem('IdTienda'));
    this.AdminLay.getTitulosNavBar();
    this.cargarArticulos();
  }
  cargarArticulos() {
    this.dataSource = new MatTableDataSource()
    this.ArticulosServicio.GetArticulosxIdTienda(this.IdTienda).subscribe({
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
  AgregarArticulos(objTienda: CatArticulos) {
    const dialogRef = this.dialog.open(AgregarArticuloComponent, {
      width: '900px', disableClose: true,
      data: objTienda
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        if (result.success) {
          this.sweet.showSwalExito("Proceso realizado", "¡Datos guardados correctamente!");
          this.AdminLay.recargarCarritoCompra();
          this.cargarArticulos();
        } else {
          this.sweet.showSwalError("Ocurrió un problema!", "No se pudo realizar el guardado.");
        }
      }
    });
  }
  Regresar() {
    this.router.navigate([`/Inicio`]);
  }
}
