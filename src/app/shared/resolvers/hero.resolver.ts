import { ActivatedRouteSnapshot, ResolveFn } from "@angular/router";
import { Hero as HeroInterface } from "../interfaces/hero.interface";
import { inject } from "@angular/core";
import { Hero as HeroService } from "../services/hero";

export const heroResolver: ResolveFn<HeroInterface> = (route: ActivatedRouteSnapshot) => 
    inject(HeroService).findOne(parseInt(route.paramMap.get('id')!, 10))
