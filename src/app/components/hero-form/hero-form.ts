import { Component, inject, output, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Hero } from '../../shared/interfaces/hero.interface';
import { heroNameValidator } from '../../shared/validators/hero-name.validators';
import { TitleCasePipe } from '@angular/common';

@Component({
  selector: 'app-hero-form',
  imports: [ReactiveFormsModule, TitleCasePipe],
  templateUrl: './hero-form.html',
  styleUrl: './hero-form.scss',
})
export class HeroForm {
  add = output<Hero>({ alias: 'sendHero' });
  readonly #formBuilder = inject(FormBuilder)
  message = signal('');

  heroForm: FormGroup = this.#formBuilder.group({
    name: ['Joker', Validators.required, heroNameValidator],
    image: ['https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/sm/370-joker.jpg'],
    alignment: ['bad'],
    powerstats: this.#formBuilder.group({
      intelligence: [100, [Validators.required, Validators.max(100), Validators.min(0)]],
      strength: [10, [Validators.required, Validators.max(100), Validators.min(0)]],
      speed: [12, [Validators.required, Validators.max(100), Validators.min(0)]],
      durability: [60, [Validators.required, Validators.max(100), Validators.min(0)]],
      power: [43, [Validators.required, Validators.max(100), Validators.min(0)]],
      combat: [70, [Validators.required, Validators.max(100), Validators.min(0)]],
    })
  });

  powerstats: string[] = ['intelligence', 'strength', 'speed', 'durability', 'power', 'combat']

  addHero() {
    if (this.heroForm.invalid) {
      this.message.set('Please correct al errors and resubmit')
    } else {
      const hero: Hero = {
        id: Math.floor(Math.random() * 1000) + 1,
        ...this.heroForm.value,
        powerstats: {...this.heroForm.value.powerstats }
      };

      console.log('creating hero', hero)
      this.add.emit(hero);
    }
  }
}
