import { NgIf } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'settings-main-component',
  imports: [RouterLink, NgIf, RouterLinkActive],
  templateUrl: './settings-main.component.html',
  styleUrl: './settings-main.component.css'
})
export class SettingsMainComponent implements OnInit {

  @Input() router = "";
  sidebarLinkClass = "link__wrapper";

  ngOnInit(): void {
    this.router === '/profile/settings' ? this.sidebarLinkClass = "link__wrapper active" : this.sidebarLinkClass = "link__wrapper";
  }
}
