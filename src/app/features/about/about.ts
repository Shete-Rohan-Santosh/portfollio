import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';
import { ScrollService } from '../../core/services/scroll.service';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrl: './about.scss'
})
export class AboutComponent {
  private data   = inject(PortfolioDataService);
  private scroll = inject(ScrollService);

  readonly profile = this.data.profile;

  navigateTo(id: string) { this.scroll.scrollTo(id); }
}
