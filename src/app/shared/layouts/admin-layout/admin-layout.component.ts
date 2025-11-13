import { Component, ViewChild } from '@angular/core';
import { SidebarComponent } from "../../sidebar/sidebar.component";
import { NavbarComponent } from "../../navbar/navbar.component";
import { RouterOutlet } from "@angular/router";

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [SidebarComponent, NavbarComponent, RouterOutlet],
  templateUrl: './admin-layout.component.html',
  styleUrl: './admin-layout.component.css'
})
export class AdminLayoutComponent {
  
    @ViewChild(NavbarComponent, { static: false })
  navbar!: NavbarComponent;
  
   public getTitulosNavBar() {
        this.navbar?.getTitle();
    }
    public recargarCarritoCompra(){
      this.navbar.cargaArticuloCliente();

    }
}
