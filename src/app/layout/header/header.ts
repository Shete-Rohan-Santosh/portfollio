import { Component, inject, signal, HostListener, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ThemeService } from '../../core/services/theme.service';
import { ScrollService } from '../../core/services/scroll.service';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';

interface NavItem {
  label: string;
  sectionId: string;
  icon: string;
}

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class HeaderComponent implements OnInit {
  private theme  = inject(ThemeService);
  private scroll = inject(ScrollService);
  private data   = inject(PortfolioDataService);

  readonly isDark     = this.theme.isDark;
  readonly isScrolled = this.scroll.isScrolled;
  readonly profile    = this.data.profile;

  readonly mobileMenuOpen = signal(false);
  readonly activeSection  = signal('hero');

  readonly navItems: NavItem[] = [
    { label: 'Home',           sectionId: 'hero',           icon: 'bi-house' },
    { label: 'About',          sectionId: 'about',          icon: 'bi-person' },
    { label: 'Skills',         sectionId: 'skills',         icon: 'bi-code-slash' },
    { label: 'Projects',       sectionId: 'projects',       icon: 'bi-folder' },
    { label: 'Experience',     sectionId: 'experience',     icon: 'bi-briefcase' },
    { label: 'Certifications', sectionId: 'certifications', icon: 'bi-award' },
    { label: 'Testimonials',   sectionId: 'testimonials',   icon: 'bi-chat-quote' },
    { label: 'Contact',        sectionId: 'contact',        icon: 'bi-envelope' }
  ];

  ngOnInit() {
    this.observeSections();
  }

  navigateTo(sectionId: string) {
    this.scroll.scrollTo(sectionId);
    this.mobileMenuOpen.set(false);
    this.activeSection.set(sectionId);
  }

  toggleMobileMenu() {
    this.mobileMenuOpen.update(v => !v);
  }

  toggleTheme() {
    this.theme.toggle();
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event) {
    const target = event.target as HTMLElement;
    if (!target.closest('.navbar')) {
      this.mobileMenuOpen.set(false);
    }
  }

  private observeSections() {
    if (typeof window === 'undefined') return;
    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            this.activeSection.set(entry.target.id);
          }
        }
      },
      { threshold: 0.3, rootMargin: '-60px 0px -60px 0px' }
    );

    setTimeout(() => {
      this.navItems.forEach(item => {
        const el = document.getElementById(item.sectionId);
        if (el) observer.observe(el);
      });
    }, 300);
  }
}
