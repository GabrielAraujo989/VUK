import { Component, computed, effect, inject, input } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { CASES } from '../../content/demo-content';
import { NavService } from '../../nav.service';

@Component({
  selector: 'app-case-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './case-page.component.html',
  styleUrl: './case-page.component.scss'
})
export class CasePageComponent {
  readonly nav = inject(NavService);
  private title = inject(Title);

  /** Vem do endereço: /trabalhos/:slug */
  readonly slug = input.required<string>();

  readonly item = computed(() => CASES.find(c => c.slug === this.slug()));
  readonly next = computed(() => CASES[(CASES.findIndex(c => c.slug === this.slug()) + 1) % CASES.length]);

  constructor() {
    effect(() => {
      const item = this.item();
      this.title.setTitle(item ? `${item.client}: ${item.campaign} | VUK` : 'Case não encontrado | VUK');
    });
  }
}
