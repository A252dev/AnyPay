import { Component } from '@angular/core';
import { WelcomeComponent } from "../../components/pages/main/welcome/welcome.component";
import { AboutComponent } from "../../components/pages/main/about/about.component";

@Component({
  selector: 'main-page',
  templateUrl: './main.component.html',
  styleUrl: './main.component.css',
  imports: [WelcomeComponent, AboutComponent]
})
export class MainPage {

}
