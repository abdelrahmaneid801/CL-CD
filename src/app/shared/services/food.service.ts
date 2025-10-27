import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FoodService {

  constructor(private http : HttpClient) { }

  getFood() {
    return this.http.get("https://free-food-menus-api-two.vercel.app/burgers")
  }
}
