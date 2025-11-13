import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { Router } from "@angular/router";
import { SweetService } from '../../../../Services/sweet.service';
import swal from 'sweetalert2';
import { AdminLayoutComponent } from '../../../../shared/layouts/admin-layout/admin-layout.component';
import { RelArticuloClienteService } from '../../../../Services/rel-articulo-cliente.service';
import { RelArticuloCliente } from '../../../../Models/RelArticuloCliente';
import { CatClientes } from '../../../../Models/CatClientes';
@Component({
  selector: 'app-carrito-compras',
  standalone: true,
  imports: [MatCardModule, MatTableModule, MatIconModule, MatButtonModule, CommonModule],
  templateUrl: './carrito-compras.component.html',
  styleUrl: './carrito-compras.component.css'
})
export class CarritoComprasComponent {
  sweet3 = swal;
  public objUsuario = new CatClientes();
  public lstRelArticuloCliente: RelArticuloCliente[] = [];
  dataSource = new MatTableDataSource();
  public displayedColumns: string[] = ['imagen', 'articulo', 'cantidad', 'total', 'sucursal', 'acciones'];

  constructor(
    private router: Router,
    private relArticuloClienteService: RelArticuloClienteService,
    private sweet: SweetService,
    private AdminLay: AdminLayoutComponent
  ) {
    this.objUsuario = JSON.parse(localStorage.getItem('usuario')!);
    this.AdminLay.getTitulosNavBar();
    this.cargaArticuloCliente();
  }

  cargaArticuloCliente() {
    this.dataSource = new MatTableDataSource();
    this.relArticuloClienteService.GetArticulosIdClientes(this.objUsuario.idClientes).subscribe({
      next: (data) => {
        if (data.length > 0) {
          this.dataSource = new MatTableDataSource(
            this.addTableRowExpanded(data)
          );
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

  EliminarArticulo(IdTienda: number) {
    this.relArticuloClienteService.EliminarArticuloCliente(IdTienda).subscribe({
      next: (data) => {
        if (data.isSuccess) {
          this.sweet.showSwalExito("Proceso realizado", "¡Datos eliminados correctamente!");
          this.cargaArticuloCliente();
        } else {
          this.sweet.showSwalError("Ocurrió un problema!", "No se pudo eliminar el registro.");
        }
      },
      error: (err) => {
        console.log(err.message);
      }
    });
  }

  ConfirmarEliminar(objTienda: RelArticuloCliente) {
    this.sweet3.fire({
      text: '',
      html: 'Desea Eliminar el Artículo ' + objTienda.descripcion,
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
        this.EliminarArticulo(objTienda.idRelArticuloCliiente);

      }
    })
  }
  Regresar() {
    this.router.navigate([`/Inicio`]);
  }
}

