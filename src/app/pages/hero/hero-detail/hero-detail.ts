import { Component, computed, inject, input, numberAttribute } from '@angular/core';
import { HeroItem } from "../../../components/hero-item/hero-item";
import { Hero as HeroService } from '../../../shared/services/hero';
import { Hero as HeroInterface } from '../../../shared/interfaces/hero.interface';
import { HeroItemNotFound } from '../../../components/hero-item-not-found/hero-item-not-found';

@Component({
  selector: 'app-hero-detail',
  imports: [HeroItem, HeroItemNotFound],
  template: `
  @if (this.isValidHero()) {
    <app-hero-item [hero]="this.hero()" />
  } @else {
    <app-hero-item-not-found />
  }

    
  `
})
export class HeroDetail {
  id = input(0, { transform: numberAttribute } );
  readonly #heroService = inject(HeroService);
  hero = computed<HeroInterface>(() => this.#heroService.findOne(this.id()));

  isValidHero = computed(() => !this.#heroService.isNullHero(this.hero()));
}
