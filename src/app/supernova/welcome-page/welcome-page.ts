import {Component, signal, ViewEncapsulation} from '@angular/core';
import {SupernovaContent} from '../components/supernova-content/supernova-content';

@Component({
  selector: 'app-welcome-page',
  imports: [
    SupernovaContent
  ],
  templateUrl: './welcome-page.html',
  styleUrl: './welcome-page.css',
  encapsulation: ViewEncapsulation.None
})
export class WelcomePage {

  contentVisible= signal<boolean>(false);

  onArrowDown() {
    this.contentVisible.set(true);
  }
}
