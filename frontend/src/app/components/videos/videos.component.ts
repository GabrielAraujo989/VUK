import { Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { REELS } from '../../content/demo-content';

@Component({
  selector: 'app-videos',
  standalone: true,
  templateUrl: './videos.component.html',
  styleUrl: './videos.component.scss'
})
export class VideosComponent {
  private sanitizer = inject(DomSanitizer);
  private dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  readonly reels = REELS;
  readonly videos = [
    { id: 'X0f5z6vYTK8', title: 'VUK Comunicação — Institucional' },
    { id: 'oqH_wN4M3HM', title: 'VUK em Ação' },
  ];
  readonly active = signal<{ title: string; url: SafeResourceUrl } | null>(null);

  open(video: { id: string; title: string }) {
    this.active.set({
      title: video.title,
      url: this.sanitizer.bypassSecurityTrustResourceUrl(
        `https://www.youtube-nocookie.com/embed/${video.id}?rel=0&autoplay=1`,
      ),
    });
    this.dialog().nativeElement.showModal();
  }

  close() {
    this.dialog().nativeElement.close();
  }

  thumb(id: string): string {
    return `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
  }
}
