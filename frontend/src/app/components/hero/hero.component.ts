import { Component, inject } from '@angular/core';
import { NavService } from '../../nav.service';
import { WHATSAPP } from '../../content/contact-info';
import { WhatsappIconComponent } from '../whatsapp/whatsapp-icon.component';
import { Wolf3dComponent } from '../wolf-3d/wolf-3d.component';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [Wolf3dComponent, WhatsappIconComponent],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss'
})
export class HeroComponent {
  readonly nav = inject(NavService);
  readonly whatsapp = WHATSAPP;
}
