import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { CatClientes } from '../Models/CatClientes';
import { ResponseApi } from '../Models/ResponseApi';

@Injectable({
  providedIn: 'root'
})
export class ClientesService {

 private http = inject(HttpClient);
   private apiUrl: string = environment.serverUrl + "/Clientes";
   constructor() { }
 
   cargaClientes() {
     return this.http.get<CatClientes[]>(`${this.apiUrl}`);
   }
 
   cargarClientesID(idCliente: number) {
     return this.http.get<CatClientes>(`${this.apiUrl}/${idCliente}`);
   }
 
   crearClientes(objCliente: CatClientes) {
     return this.http.post<ResponseApi>(this.apiUrl, objCliente);
   }
 
   editaroClientes(idCliente: number, objobjCliente: CatClientes) {
     return this.http.put<ResponseApi>(`${this.apiUrl}/${idCliente}`, objobjCliente);
   }
   EliminarClientes(id: number){     
     return this.http.delete<ResponseApi>(`${this.apiUrl}/${id}`);
   }
   Login(correo:string, password: string) {
     return this.http.get<CatClientes>(`${this.apiUrl}/Login?correo=${correo}&password=${password}`);
   }
 
}
