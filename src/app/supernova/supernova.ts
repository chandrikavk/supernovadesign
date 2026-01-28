import { Component } from '@angular/core';
import {SupernovaHeader} from './supernova-header/supernova-header';
import {WelcomePage} from './welcome-page/welcome-page';

@Component({
  selector: 'app-supernova',
  imports: [
    SupernovaHeader,
    WelcomePage
  ],
  templateUrl: './supernova.html',
  styleUrl: './supernova.css',
})
export class Supernova {

}
