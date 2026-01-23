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
      image: 'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/70-batman.jpg',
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
      image: 'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/235-ego.jpg',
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
      image: 'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/620-spider-man.jpg',
      alignment: 'good'
    }
  ]);

  readonly defaultHero: HeroInterface = {
    id: Math.floor(Math.random() * 10000) + 1000,
    name: 'Joker',
    image: "https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/370-joker.jpg",
    alignment: 'bad',
    powerstats: {
      intelligence: 100,
      strength: 10,
      speed: 12,
      durability: 60,
      power: 43,
      combat: 70,
    }
  };

  readonly NullHero: HeroInterface = {
    id: Math.floor(Math.random() * 1000) + 100000,
    name: 'Not found',
    image: 'not-found.png',
    alignment: 'bad',
    powerstats: {
      intelligence: -1,
      strength: -1,
      speed: -1,
      durability: -1,
      power: -1,
      combat: -1
    }
  };

  add(hero: HeroInterface) {
    this.heroes.update(h => [...h, hero]);
    console.log('heroes => ', this.heroes())
  }

  update(heroToUpdate: HeroInterface) {
    this.heroes.set(this.heroes().map(h => h.id === heroToUpdate.id ? heroToUpdate : h))
  }

  updatePowerstat(hero: HeroInterface, powerstat: PowerStat, value: number) {
    hero.powerstats[powerstat] += value;
  }

  remove(hero: HeroInterface) {
    const index = this.heroes().findIndex(h => h.id === hero.id);

    if (index !== -1) {
      this.heroes().splice(index, 1);
    }
  }

  findAll(): HeroInterface[] {
    return this.heroes();
  }

  findOne(id: number): HeroInterface {
    return this.heroes().find(h => h.id === id) || this.NullHero;
  }

  isDefaultHero(hero: HeroInterface): boolean {
    return this.defaultHero.id === hero.id;
  }

  isNullHero(hero: HeroInterface): boolean {
    return this.NullHero.id === hero.id;
  }
}
