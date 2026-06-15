import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';
import { ScrollService } from '../../core/services/scroll.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './footer.html',
  styleUrl: './footer.scss'
})
export class FooterComponent {
  private data   = inject(PortfolioDataService);
  private scroll = inject(ScrollService);

  readonly profile = this.data.profile;
  readonly year    = new Date().getFullYear();

  readonly quickLinks = [
    { label: 'About',          id: 'about' },
    { label: 'Skills',         id: 'skills' },
    { label: 'Projects',       id: 'projects' },
    { label: 'Experience',     id: 'experience' },
    { label: 'Certifications', id: 'certifications' },
    { label: 'Contact',        id: 'contact' }
  ];

  navigateTo(id: string) {
    this.scroll.scrollTo(id);
  }
}
