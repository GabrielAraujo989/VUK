import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ContactComponent } from './components/contact/contact.component';
import { FooterComponent } from './components/footer/footer.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { WhatsappFloatComponent } from './components/whatsapp/whatsapp-float.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavbarComponent, ContactComponent, FooterComponent, WhatsappFloatComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'VUK';

  skipToContent(event: Event, main: HTMLElement) {
    event.preventDefault();
    main.focus();
    main.scrollIntoView();
  }
}
