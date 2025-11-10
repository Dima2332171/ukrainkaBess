import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {OneLine} from './components/one-line/one-line';
import {Theme} from './core/theme/theme';
import {Stack} from './components/stack/stack';
import {Inverter} from './components/inverter/inverter';
import {Rack} from './components/rack/rack';
import {Transformer} from './components/transformer/transformer';
import {Main} from './components/main/main';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, OneLine, Stack, Inverter, Rack, Transformer, Main],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('scadaUkrainka');
  viewContainer: string = 'main';

  currentTheme: string;
  selectedBessId: number | null = null;
  selectedInverterId: number | null = null;
  selectedStackId: number | null = null;
  selectedTransformerId: number | null = null;

  constructor(private themeService: Theme) {
    this.currentTheme = this.themeService.getCurrentTheme();
  }

  toggleTheme() {
    this.themeService.toggleTheme();
    this.currentTheme = this.themeService.getCurrentTheme();
  }

  changeView(event: {view: string, id?: number}) {
    this.viewContainer = event.view
    this.selectedBessId = event.id ?? null;
    this.selectedInverterId = event.id ?? null;
    this.selectedTransformerId = event.id ?? null;
  }




}
