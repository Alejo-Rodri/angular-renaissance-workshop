import { Component, computed, inject, input, output, Signal, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Hero as HeroInterface } from '../../shared/interfaces/hero.interface';
import { heroNameValidator } from '../../shared/validators/hero-name.validators';
import { TitleCasePipe } from '@angular/common';
import { Hero as HeroService } from '../../shared/services/hero';

@Component({
  selector: 'app-hero-form',
  imports: [ReactiveFormsModule, TitleCasePipe],
  templateUrl: './hero-form.html',
  styleUrl: './hero-form.scss',
})
export class HeroForm {
  readonly #heroService = inject(HeroService)
  add = output<HeroInterface>({ alias: 'sendHero' });
  hero = input<HeroInterface>(this.#heroService.defaultHero);
  readonly #formBuilder = inject(FormBuilder)
  message = signal('');
  // TODO si intento actualizar el joker sale create
  textButton = computed(() => this.#heroService.isDefaultHero(this.hero()) ? 'Create' : 'Update')

  heroForm: Signal<FormGroup> = computed(() => 
    this.#formBuilder.group({
      name: [this.hero().name, Validators.required, heroNameValidator],
      image: [this.hero().image],
      alignment: [this.hero().alignment],
      powerstats: this.#formBuilder.group({
        intelligence: [this.hero().powerstats.intelligence, [Validators.required, Validators.max(100), Validators.min(0)]],
        strength: [this.hero().powerstats.strength, [Validators.required, Validators.max(100), Validators.min(0)]],
        speed: [this.hero().powerstats.speed, [Validators.required, Validators.max(100), Validators.min(0)]],
        durability: [this.hero().powerstats.durability, [Validators.required, Validators.max(100), Validators.min(0)]],
        power: [this.hero().powerstats.power, [Validators.required, Validators.max(100), Validators.min(0)]],
        combat: [this.hero().powerstats.combat, [Validators.required, Validators.max(100), Validators.min(0)]],
      })
    })
  );

  powerstats: string[] = ['intelligence', 'strength', 'speed', 'durability', 'power', 'combat']

  addHero() {
    if (this.heroForm().invalid) {
      this.message.set('Please correct al errors and resubmit')
    } else {
      const hero: HeroInterface = {
        id: this.hero().id,
        ...this.heroForm().value,
        powerstats: {...this.heroForm().value.powerstats }
      };

      console.log('creating hero', hero)
      this.add.emit(hero);
    }
  }
}
