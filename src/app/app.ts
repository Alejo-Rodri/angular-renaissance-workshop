import { Component, signal } from '@angular/core';
import { Header } from './shared/components/header/header';
import { Footer } from './shared/components/footer/footer';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [Header, Footer, RouterOutlet],
  template: `
    <main 
      class="grid grid-rows-[auto_1fr_auto] min-h-screen max-w-screen-2x1 justify-between mx-auto pt-4">
      <app-header class="col-span-3" />
      <router-outlet />
      <app-footer class="col-span-3" />
    </main>
  `
})
export class App {
  protected readonly title = signal<string>('angular-renaissance-workshop');
}
