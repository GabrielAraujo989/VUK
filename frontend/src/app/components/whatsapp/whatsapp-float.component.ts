import { Component } from '@angular/core';
import { WHATSAPP } from '../../content/contact-info';
import { WhatsappIconComponent } from './whatsapp-icon.component';

/** Botão flutuante do WhatsApp, presente em todas as páginas. */
@Component({
  selector: 'app-whatsapp-float',
  standalone: true,
  imports: [WhatsappIconComponent],
  template: `
    <a class="btn-whats" [href]="whatsapp.url" target="_blank" rel="noopener noreferrer"
       aria-label="Chamar no WhatsApp (abre em nova aba)">
      <app-whatsapp-icon />
      <span>WhatsApp</span>
    </a>
  `,
  styles: `
    :host {
      position: fixed;
      right: 1rem;
      bottom: 1rem;
      z-index: 40;
    }

    a {
      width: 3.5rem;
      height: 3.5rem;
      padding: 0;
      font-size: 1.125rem;
      border-radius: 999px;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);
    }

    span { display: none; }

    @media (min-width: 640px) {
      a { width: auto; padding: 0 1.4rem; font-size: 1rem; }
      span { display: inline; }
    }
  `,
})
export class WhatsappFloatComponent {
  readonly whatsapp = WHATSAPP;
}
