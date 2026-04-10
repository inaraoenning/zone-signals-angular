import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {SimuladorSinaisComponent} from '../app/simulador-zone-signals/simulador.component'

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
  imports: [SimuladorSinaisComponent]
})
export class App {
  protected readonly title = signal('zone-signals-angular');
}
