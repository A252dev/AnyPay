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
  notificationsIsOpen: boolean = false;

  // notifications
  defaultNotificationsClass: string = 'notifications__wrapper';
  // menu
  defaultMenuUpClass: string = 'navbar__up';
  defaultMenuDownClass: string = 'navbar__down';
  defaultMenuNavClass: string = 'menu__wrapper';

  toggleNotifications() {
    this.notificationsIsOpen = !this.notificationsIsOpen;
    this.menuIsOpen ? (this.defaultMenuUpClass = 'navbar__up', this.defaultMenuDownClass = 'navbar__down', this.defaultMenuNavClass = 'menu__wrapper', this.menuIsOpen = false) : null;
    this.notificationsIsOpen ? this.defaultNotificationsClass = 'notifications__wrapper open' : this.defaultNotificationsClass = 'notifications__wrapper';
  }

  toggleMenu() {
    this.menuIsOpen = !this.menuIsOpen;
    console.log(this.menuIsOpen);
    this.notificationsIsOpen ? (this.defaultNotificationsClass = 'notifications__wrapper', this.notificationsIsOpen = false) : null;
    this.menuIsOpen ? (this.defaultMenuUpClass = 'navbar__up open', this.defaultMenuDownClass = 'navbar__down open', this.defaultMenuNavClass = 'menu__wrapper open') : (this.defaultMenuUpClass = 'navbar__up', this.defaultMenuDownClass = 'navbar__down', this.defaultMenuNavClass = 'menu__wrapper');
  }
}
