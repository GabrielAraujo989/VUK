import { Component } from '@angular/core';
import { SERVICES } from '../../content/demo-content';

@Component({
  selector: 'app-services',
  standalone: true,
  templateUrl: './services.component.html',
  styleUrl: './services.component.scss'
})
export class ServicesComponent {
  readonly services = SERVICES;
}
