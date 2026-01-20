import { Component, computed, inject } from '@angular/core';
import { HeroList } from "../../components/hero-list/hero-list";
import { Hero as HeroService } from '../../shared/services/hero';

// single file component
@Component({
  selector: 'app-home',
  imports: [HeroList],
  template: `
    <app-hero-list [heroes]="heroes()" />
  `
})
export class Home {
  readonly #heroService = inject(HeroService)
  heroes = computed(() => this.#heroService.findAll())
}
