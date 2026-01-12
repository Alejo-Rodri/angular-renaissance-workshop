import { Component, computed, input, output } from '@angular/core';
import { Hero, PowerStat } from '../../shared/interfaces/hero.interface';
import { HeroPowerStatsChange } from '../../shared/interfaces/hero-powerstats-change.interface';
import { KeyValuePipe, TitleCasePipe } from '@angular/common';

@Component({
  selector: 'app-hero-item',
  imports: [KeyValuePipe, TitleCasePipe],
  templateUrl: './hero-item.html',
  styleUrl: './hero-item.scss',
})
export class HeroItem {
  hero = input.required<Hero>();
  heroPowerStatsChange = output<HeroPowerStatsChange>();

  isHero = computed(() => this.hero().alignment === 'good');

  decrementPowerStat(powerStat: PowerStat) {
    this.heroPowerStatsChange.emit({ hero: this.hero(), powerstat: powerStat, value: -1});
  }

  incrementPowerStat(powerStat: PowerStat) {
    this.heroPowerStatsChange.emit({ hero: this.hero(), powerstat: powerStat, value: 1 })
  }
}
