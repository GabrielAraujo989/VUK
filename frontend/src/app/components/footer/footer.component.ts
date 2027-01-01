import { Component, inject } from '@angular/core';
import { NavService } from '../../nav.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <!-- A folga embaixo evita que o botão flutuante do WhatsApp cubra o texto. -->
    <footer class="pt-14 pb-28">
      <div class="container mx-auto px-5 flex flex-col gap-8 items-start">
        <img src="brand/vuk-logo-branco.svg" alt="VUK Comunicação e Marketing" class="w-full max-w-sm h-auto" loading="lazy" />
        <nav aria-label="Rodapé">
          <ul class="flex flex-wrap gap-6 text-sm font-semibold">
            @for (link of nav.links; track link.id) {
              <li><a href="#/" class="hover:underline" (click)="nav.goTo(link.id, $event)">{{ link.label }}</a></li>
            }
          </ul>
        </nav>
        <div class="text-sm text-vuk-mute">
          <p>© {{ year }} VUK Marketing &amp; Propaganda. Todos os direitos reservados.</p>
          <p>Versão de apresentação: clientes, cases, números e depoimentos são fictícios.</p>
        </div>
      </div>
    </footer>
  `,
})
export class FooterComponent {
  readonly nav = inject(NavService);
  readonly year = new Date().getFullYear();
}
