import { Component } from '@angular/core';
import { WelcomeComponent } from "../../components/pages/main/welcome/welcome.component";

@Component({
  selector: 'main-page',
  templateUrl: './main.component.html',
  styleUrl: './main.component.css',
  imports: [WelcomeComponent]
})
export class MainPage {

}
