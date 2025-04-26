import { Component } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { HeaderComponent } from "./components/ui/header/header.component";
import { FooterComponent } from "./components/ui/footer/footer.component";
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, FooterComponent, NgIf],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})


export class AppComponent {
  router: string = "";

  constructor(private _router: Router) {
  }

  routeCheck(): void {
    this.router = this._router.routerState.snapshot.url.toString();
    console.log(this.router);
  }
}
