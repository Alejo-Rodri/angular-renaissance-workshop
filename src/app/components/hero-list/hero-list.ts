import { Component, inject, input } from '@angular/core';
import { HeroItem } from '../hero-item/hero-item';
import { Hero as HeroInterface } from '../../shared/interfaces/hero.interface';
import { HeroPowerStatsChange } from '../../shared/interfaces/hero-powerstats-change.interface';
import { Hero as HeroService } from '../../shared/services/hero';

@Component({
  selector: 'app-hero-list',
  imports: [HeroItem],
  templateUrl: './hero-list.html',
})
export class HeroList {
  heroes = input<HeroInterface[]>();

  readonly #heroService = inject(HeroService)

  savePowerStats({hero, powerstat, value}: HeroPowerStatsChange) {
    hero.powerstats[powerstat] += value;
    //this.#heroService.update(hero, powerstat, value);
  }
}
