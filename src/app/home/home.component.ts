import { Component, OnInit } from '@angular/core';
import { FoodService } from '../shared/services/food.service';
import { tap } from 'rxjs';
import { NgOptimizedImage } from '@angular/common'

@Component({
  selector: 'app-home',
  imports: [NgOptimizedImage],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent implements OnInit {
  foodArray: any = [];
  constructor(private food: FoodService) {}
  ngOnInit() {
    this.getFood();
  }

  getFood() {
    this.food
      .getFood()
      .pipe(tap((res) => console.log(res)))
      .subscribe((res: any) => {
        this.foodArray = res;
      });
  }
}
