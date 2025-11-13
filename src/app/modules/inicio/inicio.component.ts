import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { TiendaService } from '../../Services/tienda.service';
import { CatTiendas } from '../../Models/CatTiendas';
import { Router, ActivatedRoute } from "@angular/router";
import { MatDialog } from '@angular/material/dialog';
import { TiendasComponent } from '../tiendas/tiendas.component';
import { SweetService } from '../../Services/sweet.service';

import swal from 'sweetalert2';
import { AdminLayoutComponent } from '../../shared/layouts/admin-layout/admin-layout.component';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [MatCardModule, MatTableModule, MatIconModule, MatButtonModule],
  templateUrl: './inicio.component.html',
  styleUrl: './inicio.component.scss'
})
export class InicioComponent {

  sweet3 = swal;
  public listaTiendas: CatTiendas[] = [];
  dataSource = new MatTableDataSource();
  public displayedColumns: string[] = ['sucursal', 'direccion', 'accion'];

  constructor(
    private router: Router,
    private TiendaServicio: TiendaService,
    public dialog: MatDialog,
    private sweet: SweetService,
    private AdminLay: AdminLayoutComponent
  ) {

    this.AdminLay.getTitulosNavBar();
    this.cargarTienda();
  }
  cargarTienda() {
    this.dataSource = new MatTableDataSource()
    localStorage.removeItem(`IdTienda`);
    this.TiendaServicio.cargaTiendas().subscribe({
      next: (data) => {
        if (data.length > 0) {
          this.dataSource = new MatTableDataSource(
            this.addTableRowExpanded(data)
          );
          this.listaTiendas = data;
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

  NuevaTienda() {
    const dialogRef = this.dialog.open(TiendasComponent, {
      width: '1020px', disableClose: true,
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        if (result.success) {
          this.sweet.showSwalExito("Proceso realizado", "¡Datos guardados correctamente!");
          this.cargarTienda();
        } else {
          this.sweet.showSwalError("Ocurrió un problema!", "No se pudo realizar el guardado.");
        }
      }
    });
  }

  EditarTienda(objTienda: CatTiendas) {
    const dialogRef = this.dialog.open(TiendasComponent, {
      width: '900px', disableClose: true,
      data: objTienda
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        if (result.success) {
          this.sweet.showSwalExito("Proceso realizado", "¡Datos guardados correctamente!");
          this.cargarTienda();
        } else {
          this.sweet.showSwalError("Ocurrió un problema!", "No se pudo realizar el guardado.");
        }
      }
    });
  }

  Eliminartienda(IdTienda: number) {
    this.TiendaServicio.EliminarTienda(IdTienda).subscribe({
      next: (data) => {
        if (data.isSuccess) {
          this.sweet.showSwalExito("Proceso realizado", "¡Datos eliminados correctamente!");
          this.cargarTienda();
        } else {
          this.sweet.showSwalError("Ocurrió un problema!", "No se pudo eliminar el registro.");
        }
      },
      error: (err) => {
        console.log(err.message);
      }
    });
  }

  ConfirmarEliminar(objTienda: CatTiendas) {
    this.sweet3.fire({
      text: '',
      html: 'Desea Eliminar la tienda ' + objTienda.sucursal,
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
      if (result.isConfirmed) {
        this.Eliminartienda(objTienda.idTienda);

      }
    })
  }
  VerArticulos(row: CatTiendas) {
    localStorage.setItem('IdTienda', row.idTienda.toString());
    this.router.navigate([`/Comprar`]);
  }
}
