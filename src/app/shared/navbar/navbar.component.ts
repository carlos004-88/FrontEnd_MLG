import { Component, ElementRef, Inject } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatMenuModule } from '@angular/material/menu';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RelArticuloCliente } from '../../Models/RelArticuloCliente';
import { RelArticuloClienteService } from '../../Services/rel-articulo-cliente.service';
import { CatClientes } from '../../Models/CatClientes';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule,
    MatButtonModule,
    MatIconModule,
    MatListModule,
    MatMenuModule,
    MatSidenavModule,
    MatToolbarModule
  ],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})


export class NavbarComponent {
  public mostrar: boolean = false;

  private location: Location;
  public btnRegresarCenso!: boolean;
  public TituloPagina!: string;
  userName: string = 'Carlos Robles';

  private nativeElement: Node;

  public lstRelArticuloCliente: RelArticuloCliente[] = [];
  public objUsuario = new CatClientes();
  constructor(
    locations: Location,
    private relArticuloClienteService: RelArticuloClienteService,
    @Inject(ElementRef) private element: ElementRef,
    @Inject(Router) private router: Router,
    public dialog: MatDialog
  ) {

    this.location = locations;
    this.nativeElement = element.nativeElement;
    this.getTitle();

   this.objUsuario = JSON.parse(localStorage.getItem('usuario')!);
   
    this.cargaArticuloCliente();
   if(this.objUsuario == null){
    this.cerrarSesion();
   }

  }
  cerrarSesion() {
   localStorage.removeItem(`usuario`);
   this.router.navigate([``]);
  } 

  getTitle() {
    const titlee: any = this.location.prepareExternalUrl(this.location.path());
    const Separate: Array<any> = titlee.replace("#", "").split("/");
    Separate.forEach((item) => {
      switch (item) {
        case "Inicio":
          this.TituloPagina = "Comprar artículos";
          break;
        case "Articulos":
          this.TituloPagina = "Catálogo de Articulos";
          break;
        case "Tiendas":
          this.TituloPagina = "Catálogo de Tiendas";
          break;
        case "Clientes":
          this.TituloPagina = "Información del Cliente";
          break;
        case "Comprar":
          this.TituloPagina = "Comprar Artículos";
          break;
        default:
        case "Carrito":
          this.TituloPagina = "Carrito de compras";
          break;
          this.TituloPagina = '';
          break;
      }
    });
  }
  openRightbar() {
    this.router.navigate([`/Carrito`]);
  }

  cargaArticuloCliente() {
    this.relArticuloClienteService.GetArticulosIdClientes(this.objUsuario.idClientes).subscribe({
      next: (data) => {
        if (data.length > 0) {
          this.lstRelArticuloCliente = data;
        }
      },
      error: (err) => {
        console.log(err.message);
      }
    });
  }
}
