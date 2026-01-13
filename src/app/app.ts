import { Component, signal } from '@angular/core';
import { HeroList } from './components/hero-list/hero-list';
import { HeroNew } from './components/hero-new/hero-new';
import { Hero } from './shared/interfaces/hero.interface';

@Component({
  selector: 'app-root',
  imports: [HeroList, HeroNew],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('angular-renaissance-workshop');

  heroes = signal<Hero[]>([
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

  addHero(hero: Hero) {
    this.heroes.update(h => [...h, hero]);
    console.log('heroes => ', this.heroes())
  }
}
