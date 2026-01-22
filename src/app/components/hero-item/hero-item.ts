import { Component, computed, input, output } from '@angular/core';
import { Hero, PowerStat } from '../../shared/interfaces/hero.interface';
import { HeroPowerStatsChange } from '../../shared/interfaces/hero-powerstats-change.interface';
import { KeyValuePipe, TitleCasePipe } from '@angular/common';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-hero-item',
  imports: [KeyValuePipe, TitleCasePipe, RouterLink],
  templateUrl: './hero-item.html',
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
