import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Boto }  from './components/boto/boto';

@Component({
  imports: [RouterOutlet, Boto],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('gymflow');
}
