import { Component, input, signal } from '@angular/core';
import { HeroItem } from '../hero-item/hero-item';
import { Hero } from '../../shared/interfaces/hero.interface';
import { HeroPowerStatsChange } from '../../shared/interfaces/hero-powerstats-change.interface';

@Component({
  selector: 'app-hero-list',
  imports: [HeroItem],
  templateUrl: './hero-list.html',
  styleUrl: './hero-list.scss',
})
export class HeroList {
  heroes = input<Hero[]>();

  savePowerStats({hero, powerstat, value}: HeroPowerStatsChange) {
    hero.powerstats[powerstat] += value;
  }
}
