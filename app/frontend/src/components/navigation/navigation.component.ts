import { Component, ViewEncapsulation } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-navigation',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './navigation.component.html',
  styleUrl: './navigation.component.less',
  host: {
    class: 'navigation glass'
  },
  encapsulation: ViewEncapsulation.None
})
export class NavigationComponent {}
