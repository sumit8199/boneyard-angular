import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Card } from "./card/card";
import { SkeletonComponent } from 'boneyard-js/angular'
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Card, SkeletonComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('backbone-skelaton-example');
  public isLoading = true;


  ngOnInit() {
    // 3000ms = 3 seconds
    setTimeout(() => {
      this.isLoading = false;
    }, 3000);
  }
}
