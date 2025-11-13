import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { CatTiendas } from '../Models/CatTiendas';
import { ResponseApi } from '../Models/ResponseApi';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TiendaService {

  private http = inject(HttpClient);
  private apiUrl: string = environment.serverUrl + "/Tiendas";
  constructor() { }

  cargaTiendas() {
    return this.http.get<CatTiendas[]>(this.apiUrl);
  }

  cargarTiendaxID(id: number) {
    return this.http.get<CatTiendas>(`${this.apiUrl}/${id}`);
  }

  crearTienda(objTienda: CatTiendas) {
    return this.http.post<ResponseApi>(this.apiUrl, objTienda);
  }

  editarTienda(idTienda: number, objTienda: CatTiendas) {
    return this.http.put<ResponseApi>(`${this.apiUrl}/${idTienda}`, objTienda);
  }
  EliminarTienda(id: number){
    
    return this.http.delete<ResponseApi>(`${this.apiUrl}/${id}`);
  }
}
