import { Component, HostListener, inject, signal } from '@angular/core';
import { NavService } from '../../nav.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {
  readonly nav = inject(NavService);
  readonly scrolled = signal(false);
  readonly open = signal(false);

  @HostListener('window:scroll')
  onScroll() {
    this.scrolled.set(window.scrollY > 24);
  }

  @HostListener('document:keydown.escape')
  close() {
    this.open.set(false);
  }

  go(id: string, event: Event) {
    this.close();
    this.nav.goTo(id, event);
  }
}
