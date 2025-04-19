import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {

  isOpen: boolean = false;

  showNav: Object = ["display", "flex"];

  openNav(){
    this.isOpen = !this.isOpen;
    this.isOpen ? console.log("open") : console.log("closed");
  }

}
