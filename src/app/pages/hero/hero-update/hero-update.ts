import { Component, computed, inject } from '@angular/core';
import { HeroForm } from "../../../components/hero-form/hero-form";
import { Hero as HeroInterface } from '../../../shared/interfaces/hero.interface';
import { ActivatedRoute, Router } from '@angular/router';
import { Hero as HeroService } from '../../../shared/services/hero';
import { HeroItemNotFound } from '../../../components/hero-item-not-found/hero-item-not-found';

@Component({
  selector: 'app-hero-update',
  imports: [HeroForm, HeroItemNotFound],
  template: `
    @if (isValidHero()) {
      <div class="flex flex-col items-center bg-[rgb(94,104,255)]">
        <h3 class="text-2x1 font-bold text-white">Update the Hero</h3>
        <app-hero-form [hero]="hero" (sendHero)="updateHero($event)" />
      </div>
    } @else {
      <app-hero-item-not-found />
    }
  `
})
export class HeroUpdate {
  readonly #heroService = inject(HeroService);
  readonly #router = inject(Router);
  readonly #activatedRoute = inject(ActivatedRoute);
  hero: HeroInterface = this.#activatedRoute.snapshot.data['hero'];

  updateHero(hero: HeroInterface) {
    console.log('Updating hero', hero)
    this.#heroService.update(hero)
    this.#router.navigate(['/home'])
  }

  isValidHero = computed(() => !this.#heroService.isNullHero(this.hero));
}
