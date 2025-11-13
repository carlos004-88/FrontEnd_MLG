import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { ResponseApi } from '../Models/ResponseApi';
import { CatArticulos } from '../Models/CatArticulos';

@Injectable({
  providedIn: 'root'
})
export class ArticulosService {

 private http = inject(HttpClient);
   private apiUrl: string = environment.serverUrl + "/Articulos";
   constructor() { }
 
   cargaArticulos() {
     return this.http.get<any[]>(`${this.apiUrl}/GetArticulosTienda`);
   }
 
   cargarArticulosID(id: number) {
     return this.http.get<CatArticulos>(`${this.apiUrl}/${id}`);
   }
 
   crearArticulos(objArticulos: CatArticulos) {
     return this.http.post<ResponseApi>(this.apiUrl, objArticulos);
   }
 
   editarArticulos(idArticulos: number, objArticulos: CatArticulos) {
     return this.http.put<ResponseApi>(`${this.apiUrl}/${idArticulos}`, objArticulos);
   }
   EliminarArticulos(id: number){
     
     return this.http.delete<ResponseApi>(`${this.apiUrl}/${id}`);
   }
   GetArticulosxIdTienda(idTienda: number){    
     return this.http.get<any[]>(`${this.apiUrl}/GetArticulosxIdTienda?IdTienda=${idTienda}`);
   }
}
