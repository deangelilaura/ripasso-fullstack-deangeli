import { Component, signal, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BranoService } from './services/brano-service';
import { ListaBrani } from './pages/lista-brani/lista-brani';

@Component({
  imports: [ListaBrani],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('frontend');
  constructor() {
    const brani$ = inject(BranoService).getBrani();
    brani$.subscribe(d => console.log('1°', d.length));
    brani$.subscribe(d => console.log('2°', d.length));
  }
}

