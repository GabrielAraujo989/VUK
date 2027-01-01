import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';

/** Leva o visitante até uma seção da página inicial, mesmo a partir de um case. */
@Injectable({ providedIn: 'root' })
export class NavService {
  private router = inject(Router);

  readonly links = [
    { id: 'trabalhos', label: 'Trabalhos' },
    { id: 'servicos', label: 'Serviços' },
    { id: 'videos', label: 'Vídeos' },
    { id: 'marca', label: 'A marca' },
    { id: 'contato', label: 'Contato' },
  ];

  goTo(id: string, event?: Event) {
    event?.preventDefault();
    const scroll = () => {
      const section = document.getElementById(id);
      if (!section) return;
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      section.focus({ preventScroll: true });
      section.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    };
    // O contato existe em todas as páginas; o resto só na inicial.
    if (document.getElementById(id)) {
      scroll();
    } else {
      this.router.navigateByUrl('/').then(() => setTimeout(scroll, 60));
    }
  }
}
