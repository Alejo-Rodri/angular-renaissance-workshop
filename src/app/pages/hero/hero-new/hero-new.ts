import { Component, inject } from '@angular/core';
import { HeroForm } from "../../../components/hero-form/hero-form";
import { Hero as HeroService} from '../../../shared/services/hero';
import { Hero as HeroInterface} from '../../../shared/interfaces/hero.interface';

@Component({
  selector: 'app-hero-new',
  imports: [HeroForm],
  template: `
  <app-hero-form (sendHero)="addHero($event)" />
  `
})
export class HeroNew {
  readonly #heroService = inject(HeroService)
  addHero(_hero: HeroInterface) {
    const hero: HeroInterface = {
      ..._hero,
      id: Math.floor(Math.random() * 100) +1
    }

    console.log('creating hero', hero)
    this.#heroService.add(_hero);
  }
}
