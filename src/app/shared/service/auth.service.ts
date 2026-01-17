import { Injectable } from '@angular/core';
import { Ilogin, Iregister } from '../models/auth';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, skipUntil, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
    BASE_URL : string =`https://mykart-bice.vercel.app/api`
  constructor(
    private _http : HttpClient
  ) { }
  // /api/users/login
  $signin : Subject<boolean> = new Subject<boolean>() 
  // $isLogged : Subject<boolean> = new Subject() 
  // $name : BehaviorSubject<string> = new BehaviorSubject('') 
  login(obj:Ilogin):Observable<any>{
    return this._http.post<any>(`${this.BASE_URL}/users/login`,obj)
  }
  
  signup(obj:Iregister){
    return this._http.post(`${this.BASE_URL}/users/register`,obj)
  }

  setToken(token:string){
    localStorage.setItem("token",token)
  }
  
}
