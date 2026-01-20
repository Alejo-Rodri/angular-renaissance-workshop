import { Component, computed, inject, signal } from '@angular/core';
import { HeroList } from './components/hero-list/hero-list';
import { HeroNew } from './components/hero-new/hero-new';
import { Hero as HeroService } from './shared/services/hero';
import { Hero as HeroInterface } from './shared/interfaces/hero.interface';
import { Header } from './shared/components/header/header';
import { Footer } from './shared/components/footer/footer';

@Component({
  selector: 'app-root',
  imports: [HeroList, HeroNew, Header, Footer],
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal<string>('angular-renaissance-workshop');
  readonly #heroService = inject(HeroService);

  heroes = computed(() => this.#heroService.findAll());

  addHero(hero: HeroInterface) {
    this.#heroService.add(hero);
  }
}
