import { Injectable, signal } from '@angular/core';
import { Hero as HeroInterface, PowerStat } from '../interfaces/hero.interface';

@Injectable({
  providedIn: 'root',
})
export class Hero {
  heroes = signal<HeroInterface[]>([
    {
      id: 70,
      name: 'Batman',
      powerstats: {
        intelligence: 100,
        strength: 26,
        speed: 27,
        durability: 50,
        power: 47,
        combat: 100
      },
      image: 'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/sm/70-batman.jpg',
      alignment: 'good'
    },
    {
      "id": 235,
      "name": "Ego",
      "powerstats": {
        "intelligence": 88,
        "strength": 80,
        "speed": 83,
        "durability": 99,
        "power": 71,
        "combat": 28
      },
      image: 'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/sm/235-ego.jpg',
      alignment: 'bad',
    },
    {
      id: 620,
      name: 'Spider Man',
      powerstats: {
        intelligence: 90,
        strength: 55,
        speed: 67,
        durability: 90,
        power: 84,
        combat: 85
      },
      image: 'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/sm/620-spider-man.jpg',
      alignment: 'good'
    }
  ]);

  add(hero: HeroInterface) {
    this.heroes.update(h => [...h, hero]);
    console.log('heroes => ', this.heroes())
  }

  update(hero: HeroInterface, powerstat: PowerStat, value: number) {
    hero.powerstats[powerstat] += value;
  }

  findAll(): HeroInterface[] {
    return this.heroes();
  }
}
