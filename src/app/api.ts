import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Api {

  constructor(private http:HttpClient){}

  getCallProducts(){
    return this.http.get('https://fakestoreapi.com/products')
  }

  getSingleProduct(id: string) {
    return this.http.get(`https://fakestoreapi.com/products/${id}`)
  }
}
