 
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { ResponseApi } from '../Models/ResponseApi';
import { HttpClient } from '@angular/common/http';
import { RelArticuloCliente } from '../Models/RelArticuloCliente';

@Injectable({
  providedIn: 'root'
})
export class RelArticuloClienteService {

 
  private http = inject(HttpClient);
     private apiUrl: string = environment.serverUrl + "/RelArticuloClientes";
     constructor() { }
   
     cargaArticuloCliente() {
       return this.http.get<RelArticuloCliente[]>(this.apiUrl);
     }
   
     cargarArticuloClienteID(id: number) {
       return this.http.get<RelArticuloCliente>(`${this.apiUrl}/${id}`);
     }
   
     crearArticuloCliente(objArticuloCliente: RelArticuloCliente) {
       return this.http.post<ResponseApi>(this.apiUrl, objArticuloCliente);
     }
   
     editarArticuloCliente(idArticuloCliente: number, objArticuloCliente: RelArticuloCliente) {
       return this.http.put<ResponseApi>(`${this.apiUrl}/${idArticuloCliente}`, objArticuloCliente);
     }

     EliminarArticuloCliente(id: number) {       
       return this.http.delete<ResponseApi>(`${this.apiUrl}/${id}`);
     }
     
   GetArticulosIdClientes(IdCliente: number){    
     return this.http.get<any[]>(`${this.apiUrl}/GetArticulosIdClientes?IdCliente=${IdCliente}`);
   }
}
