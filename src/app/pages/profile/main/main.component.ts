import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'profile-main-page',
  imports: [RouterLink],
  templateUrl: './main.component.html',
  styleUrl: './main.component.css'
})
export class ProfileMainPage {

  menuIsOpen: boolean = false;

  defaultMenuUpClass: string = 'navbar__up';
  defaultMenuDownClass: string = 'navbar__down';
  defaultMenuNavClass: string = 'menu__wrapper';

  toggleMenu() {
    this.menuIsOpen = !this.menuIsOpen;
    console.log(this.menuIsOpen);
    if (this.menuIsOpen) {
      this.defaultMenuUpClass = 'navbar__up open';
      this.defaultMenuDownClass = 'navbar__down open';
      this.defaultMenuNavClass = 'menu__wrapper open';
    } else {
      this.defaultMenuUpClass = 'navbar__up';
      this.defaultMenuDownClass = 'navbar__down';
      this.defaultMenuNavClass = 'menu__wrapper';
    }
  }

}
