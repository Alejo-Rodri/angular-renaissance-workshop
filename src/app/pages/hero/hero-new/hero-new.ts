import { Component, inject } from '@angular/core';
import { HeroForm } from "../../../components/hero-form/hero-form";
import { Hero as HeroService} from '../../../shared/services/hero';
import { Hero as HeroInterface} from '../../../shared/interfaces/hero.interface';
import { Router } from '@angular/router';

@Component({
  selector: 'app-hero-new',
  imports: [HeroForm],
  template: `
  <div class="flex flex-col items-center bg-[cadetblue]">
    <h3 class="text-2x1 font-bold text-white">I NEED A HERO!!!</h3>
    <app-hero-form (sendHero)="addHero($event)" />
  </div>
  `
})
export class HeroNew {
  readonly #heroService = inject(HeroService)
  readonly #router = inject(Router)
  
  addHero(_hero: HeroInterface) {
    const hero: HeroInterface = {
      ..._hero,
      id: Math.floor(Math.random() * 100) +1
    };

    console.log('creating hero', hero)
    this.#heroService.add(hero);
    this.#router.navigate(['/home'])
  }
}
