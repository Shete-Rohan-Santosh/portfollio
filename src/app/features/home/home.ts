import { Component, OnInit, AfterViewInit, PLATFORM_ID, Inject } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { HeroComponent }           from '../hero/hero';
import { AboutComponent }          from '../about/about';
import { SkillsComponent }         from '../skills/skills';
import { ProjectsComponent }       from '../projects/projects';
import { ExperienceComponent }     from '../experience/experience';
import { CertificationsComponent } from '../certifications/certifications';
import { TestimonialsComponent }   from '../testimonials/testimonials';
import { ContactComponent }        from '../contact/contact';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    HeroComponent,
    AboutComponent,
    SkillsComponent,
    ProjectsComponent,
    ExperienceComponent,
    CertificationsComponent,
    TestimonialsComponent,
    ContactComponent
  ],
  template: `
    <app-hero></app-hero>
    <app-about></app-about>
    <app-skills></app-skills>
    <app-projects></app-projects>
    <app-experience></app-experience>
    <app-certifications></app-certifications>
    <app-testimonials></app-testimonials>
    <app-contact></app-contact>
  `
})
export class HomeComponent implements AfterViewInit {
  constructor(@Inject(PLATFORM_ID) private platformId: object) {}

  ngAfterViewInit() {
    if (!isPlatformBrowser(this.platformId)) return;
    this.initScrollReveal();
  }

  private initScrollReveal() {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    els.forEach(el => observer.observe(el));

    // Re-observe after route changes in SPA context
    const mutObs = new MutationObserver(() => {
      const newEls = document.querySelectorAll('.reveal:not(.revealed), .reveal-left:not(.revealed), .reveal-right:not(.revealed)');
      newEls.forEach(el => observer.observe(el));
    });
    mutObs.observe(document.body, { childList: true, subtree: true });
  }
}
