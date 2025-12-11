import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class DataService {
  constructor(private _HttpClient:HttpClient){}
  getMeals():Observable<any>{
    let res=this._HttpClient.get('https://dummyjson.com/recipes');
    return res;
  }
   getRecipeById(id: number): Observable<any> {
  return this._HttpClient.get(`https://dummyjson.com/recipes/${id}`);
}
 userLogin(data:any):Observable<any>{
    let res=this._HttpClient.post("https://dummyjson.com/user/login",data);
    return res;
  }
  islogined=new BehaviorSubject(false);
}

