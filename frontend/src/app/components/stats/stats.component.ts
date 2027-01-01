import { Component } from '@angular/core';
import { CLIENTS, STATS, TESTIMONIALS } from '../../content/demo-content';

/** Provas: clientes, números e depoimentos. */
@Component({
  selector: 'app-stats',
  standalone: true,
  templateUrl: './stats.component.html',
  styleUrl: './stats.component.scss'
})
export class StatsComponent {
  readonly clients = CLIENTS;
  readonly stats = STATS;
  readonly testimonials = TESTIMONIALS;
}
