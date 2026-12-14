import {inject, Service} from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {Observable} from "rxjs";
import {FamiliaDato, FamiliaRequest, FiltroFamilias, TipoOrganismoRef} from "../modelos/familia";
import {Familia, TipoOrganismo} from "../modelos/catalogo";

@Service()
export class FamiliaService {


  private http = inject(HttpClient);


  consultarFamulias():Observable<FamiliaDato[]> {
    return this.http.get<FamiliaDato[]>("/api/familias");
  }



  filtrarFamilias(filtros:FiltroFamilias):Observable<FamiliaDato[]> {
    let params = new HttpParams();

    if (filtros.nombre) {
      params = params.set('nombre', filtros.nombre);
    }
    if (filtros.orden) {
      params = params.set('orden', filtros.orden);
    }
    if (filtros.idTipo !== null) {
      params = params.set('organismo', filtros.idTipo);
    }
    return this.http.get<FamiliaDato[]>("/api/familias/filtrar",{params});
  }


  consultarOrganismos():Observable<TipoOrganismoRef[]>{
    return this.http.get<TipoOrganismoRef[]>("/api/organismos");
  }



  crear(json : FamiliaRequest): Observable<any>{
    return this.http.post("/api/familias/crear", json)
  }



  borrar(id:number):Observable<any>{
    return  this.http.patch("/api/familias/"+ id,{})
  }


  actualizar(id: number, datos: FamiliaRequest): Observable<FamiliaDato> {
    return this.http.put<FamiliaDato>(`/api/familias/${id}`, datos);
  }










}

