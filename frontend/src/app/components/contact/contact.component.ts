import { Component, ElementRef, inject, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { WHATSAPP } from '../../content/contact-info';
import { WhatsappIconComponent } from '../whatsapp/whatsapp-icon.component';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule, WhatsappIconComponent],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {
  private host = inject<ElementRef<HTMLElement>>(ElementRef);
  readonly whatsapp = WHATSAPP;

  formData = { name: '', email: '', phone: '', message: '' };
  readonly sent = signal(false);

  onSubmit(form: NgForm) {
    this.sent.set(false);
    if (form.invalid) {
      form.control.markAllAsTouched();
      this.host.nativeElement.querySelector<HTMLElement>('input.ng-invalid, textarea.ng-invalid')?.focus();
      return;
    }
    // Versão de apresentação: nada é enviado nem guardado.
    this.sent.set(true);
    // Sem o blur, o campo que ficou focado mostraria erro logo depois de limpar.
    (document.activeElement as HTMLElement | null)?.blur();
    form.resetForm();
  }
}
