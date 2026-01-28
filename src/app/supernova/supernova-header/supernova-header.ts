import {Component, signal} from '@angular/core';
import {NgClass} from '@angular/common';

@Component({
  selector: 'supernova-header',
  imports: [
    NgClass
  ],
  templateUrl: './supernova-header.html',
  styleUrl: './supernova-header.css',
})
export class SupernovaHeader {
  tabsList = signal<any>([
    {id: 'swap', label: 'SWAP',selected: true},
    {id: 'portfolio', label: 'PORTFOLIO', selected: false},
    {id: 'LIQUIDITY', label: 'LIQUIDITY', selected: false},
    {id: 'LOCKS', label: 'LOCKS', selected: false},
  ])
}
