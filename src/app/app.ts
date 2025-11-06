import { Component, signal } from '@angular/core';
import { HeaderComponent } from './components/header.component/header.component';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [HeaderComponent, RouterOutlet],
  standalone: true,
  template: `
    <app-header/>
    <router-outlet/>
  `,
  styles: [],
})
export class App {
}
