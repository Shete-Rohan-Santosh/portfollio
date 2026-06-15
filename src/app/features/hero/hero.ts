import { Component, inject, OnInit, OnDestroy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';
import { ScrollService } from '../../core/services/scroll.service';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.html',
  styleUrl: './hero.scss'
})
export class HeroComponent implements OnInit, OnDestroy {
  private data   = inject(PortfolioDataService);
  private scroll = inject(ScrollService);

  readonly profile     = this.data.profile;
  readonly currentRole = signal('');
  readonly showCursor  = signal(true);

  private roleIndex   = 0;
  private charIndex   = 0;
  private isDeleting  = false;
  private typeTimer?: ReturnType<typeof setTimeout>;
  private cursorTimer?: ReturnType<typeof setInterval>;

  ngOnInit() {
    this.startTyping();
    this.cursorTimer = setInterval(() => {
      this.showCursor.update(v => !v);
    }, 530);
  }

  ngOnDestroy() {
    clearTimeout(this.typeTimer);
    clearInterval(this.cursorTimer);
  }

  private startTyping() {
    const roles = this.profile().roles;
    const role  = roles[this.roleIndex];

    if (this.isDeleting) {
      this.currentRole.set(role.slice(0, --this.charIndex));
    } else {
      this.currentRole.set(role.slice(0, ++this.charIndex));
    }

    const atEnd   = !this.isDeleting && this.charIndex === role.length;
    const atStart = this.isDeleting && this.charIndex === 0;

    let delay = this.isDeleting ? 60 : 100;
    if (atEnd)   { delay = 2000; this.isDeleting = true; }
    if (atStart) { this.isDeleting = false; this.roleIndex = (this.roleIndex + 1) % roles.length; delay = 400; }

    this.typeTimer = setTimeout(() => this.startTyping(), delay);
  }

  navigateTo(id: string) { this.scroll.scrollTo(id); }
  scrollToProjects()     { this.scroll.scrollTo('projects'); }
}
