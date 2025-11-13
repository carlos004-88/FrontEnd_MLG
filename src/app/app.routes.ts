import { Routes } from '@angular/router';
import { InicioComponent } from './modules/inicio/inicio.component';
import { TiendasComponent } from './modules/tiendas/tiendas.component';
import { SidebarComponent } from './shared/sidebar/sidebar.component';
import { AdminLayoutComponent } from './shared/layouts/admin-layout/admin-layout.component';
import { ArticulosComponent } from './modules/articulos/articulos.component';
import { ClientesComponent } from './modules/clientes/clientes.component';
import { LoginLayoutComponent } from './shared/layouts/login-layout/login-layout.component';
import { LoginComponent } from './modules/seguridad/login/login.component';
import { NuevoUsuarioComponent } from './modules/seguridad/login/nuevo-usuario/nuevo-usuario.component';
import { SeleccionarArticulosComponent } from './modules/inicio/seleccionar-articulos/seleccionar-articulos.component';
import { CarritoComprasComponent } from './modules/inicio/seleccionar-articulos/carrito-compras/carrito-compras.component';

export const routes: Routes = [
    {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: '',
    component: AdminLayoutComponent,
    runGuardsAndResolvers: 'always',
    children: [
      {
        path: '', 
        component:AdminLayoutComponent
      },
      {
        path: 'Inicio',
        component: InicioComponent
      },
      {
        path: 'Tiendas',
        component: TiendasComponent
      },
      {
        path: 'Articulos',
        component: ArticulosComponent
      },
      {
        path: 'Clientes',
        component: ClientesComponent
      },
      {
        path: 'Comprar',
        component: SeleccionarArticulosComponent
      },
      {
        path: 'Carrito',
        component: CarritoComprasComponent
      },
    ]
  },
  {
    path: 'sidebar',
    component: SidebarComponent
  },
   {
    path: '',
    component: LoginLayoutComponent,
    runGuardsAndResolvers: 'always',
    children: [
      {
      path: 'login',
      component: LoginComponent
    }
  ],
    
  },
];
