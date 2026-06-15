import { Injectable, PLATFORM_ID, Inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { fromEvent, throttleTime, map, distinctUntilChanged } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ScrollService {
  readonly scrollY   = signal<number>(0);
  readonly isScrolled = signal<boolean>(false);
  readonly showScrollTop = signal<boolean>(false);

  constructor(@Inject(PLATFORM_ID) private platformId: object) {
    if (isPlatformBrowser(this.platformId)) {
      fromEvent(window, 'scroll')
        .pipe(
          throttleTime(100),
          map(() => window.scrollY),
          distinctUntilChanged()
        )
        .subscribe(y => {
          this.scrollY.set(y);
          this.isScrolled.set(y > 80);
          this.showScrollTop.set(y > 400);
        });
    }
  }

  scrollTo(sectionId: string) {
    if (!isPlatformBrowser(this.platformId)) return;
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  scrollToTop() {
    if (isPlatformBrowser(this.platformId)) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }
}
