import { Component } from '@angular/core';
import { BrandComponent } from '../brand/brand.component';
import { HeroComponent } from '../hero/hero.component';
import { PortfolioComponent } from '../portfolio/portfolio.component';
import { ServicesComponent } from '../services/services.component';
import { StatsComponent } from '../stats/stats.component';
import { VideosComponent } from '../videos/videos.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [HeroComponent, PortfolioComponent, ServicesComponent, VideosComponent, BrandComponent, StatsComponent],
  template: `
    <app-hero />
    <app-portfolio />
    <app-services />
    <app-videos />
    <app-brand />
    <app-stats />
  `,
})
export class HomeComponent {}
