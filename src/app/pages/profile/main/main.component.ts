import { Component, OnInit, Output } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ProfileMainComponent } from '../../../components/pages/profile/main/main.component';
import { NgIf } from '@angular/common';
import { PayoutComponent } from "../../../components/pages/profile/payout/payout.component";
import { SettingsMainComponent } from "../../../components/pages/profile/settings/settings-main/settings-main.component";

@Component({
  selector: 'profile-main-page',
  imports: [NgIf, RouterLink, ProfileMainComponent, PayoutComponent, SettingsMainComponent],
  templateUrl: './main.component.html',
  styleUrl: './main.component.css'
})
export class ProfileMainPage implements OnInit {

  router: string = "";
  constructor(private _router: Router) {
  }
  ngOnInit(): void {
    console.log('updated');
    this.router = this._router.routerState.snapshot.url.toString();

    this.router === '/profile/main' ? (this.defaultSidebarMainClass = "link active", this.defaultSidebarPayoutClass = "link", this.defaultSidebarSettingsClass = "link") : null;
    this.router === '/profile/payout' ? (this.defaultSidebarPayoutClass = "link active", this.defaultSidebarMainClass = "link", this.defaultSidebarSettingsClass = "link") : null;
    this.router === '/profile/settings' ? (this.defaultSidebarSettingsClass = "link active", this.defaultSidebarMainClass = "link", this.defaultSidebarPayoutClass = "link") : null;
  }

  menuIsOpen: boolean = false;
  notificationsIsOpen: boolean = false;

  // sidebar
  defaultSidebarMainClass: string = "link";
  defaultSidebarPayoutClass: string = "link";
  defaultSidebarSettingsClass: string = "link";

  // notifications
  defaultNotificationsClass: string = 'notifications__wrapper';

  // menu
  defaultMenuUpClass: string = 'navbar__up';
  defaultMenuDownClass: string = 'navbar__down';
  defaultMenuNavClass: string = 'menu__wrapper';

  toggleNotifications(): void {
    this.notificationsIsOpen = !this.notificationsIsOpen;
    this.menuIsOpen ? (this.defaultMenuUpClass = 'navbar__up', this.defaultMenuDownClass = 'navbar__down', this.defaultMenuNavClass = 'menu__wrapper', this.menuIsOpen = false) : null;
    this.notificationsIsOpen ? this.defaultNotificationsClass = 'notifications__wrapper open' : this.defaultNotificationsClass = 'notifications__wrapper';
  }

  toggleMenu(): void {
    this.menuIsOpen = !this.menuIsOpen;
    console.log(this.menuIsOpen);
    this.notificationsIsOpen ? (this.defaultNotificationsClass = 'notifications__wrapper', this.notificationsIsOpen = false) : null;
    this.menuIsOpen ? (this.defaultMenuUpClass = 'navbar__up open', this.defaultMenuDownClass = 'navbar__down open', this.defaultMenuNavClass = 'menu__wrapper open') : (this.defaultMenuUpClass = 'navbar__up', this.defaultMenuDownClass = 'navbar__down', this.defaultMenuNavClass = 'menu__wrapper');
  }
}
