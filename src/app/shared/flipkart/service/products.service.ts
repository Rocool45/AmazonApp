import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {
    Base_Url = environment.BASE_URL
  constructor(
    private _http:HttpClient
  ) { }

  fetchallProducts():Observable<any>{
  return  this._http.get(`${this.Base_Url}/products`)
  }

   Product(id:string):Observable<any>{
  return  this._http.get(`${this.Base_Url}/products/${id}`)
  }

}
