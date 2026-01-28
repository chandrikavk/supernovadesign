import {Component, computed, input} from '@angular/core';
import {CONTENTS, TITLES} from './supernova-contant.constants';

@Component({
  selector: 'app-supernova-content',
  imports: [],
  templateUrl: './supernova-content.html',
  styleUrl: './supernova-content.css',
})
export class SupernovaContent {
  type = input<string>();
  withLaunchButton = input<boolean>(true);
  title = computed(() => TITLES[this.type() as keyof typeof TITLES]);
  description = computed(() => CONTENTS[this.type() as keyof typeof CONTENTS]);

}
