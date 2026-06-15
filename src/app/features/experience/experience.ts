import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './experience.html',
  styleUrl: './experience.scss'
})
export class ExperienceComponent {
  private data = inject(PortfolioDataService);

  readonly experience  = this.data.experience;
  readonly expandedId  = signal<number | null>(null);

  toggleExpand(id: number) {
    this.expandedId.update(v => v === id ? null : id);
  }

  getDuration(start: string, end: string | 'Present'): string {
    const startDate = new Date(start + ' 1');
    const endDate   = end === 'Present' ? new Date() : new Date(end + ' 1');
    const months = (endDate.getFullYear() - startDate.getFullYear()) * 12 +
                   (endDate.getMonth() - startDate.getMonth());
    const yrs = Math.floor(months / 12);
    const mos = months % 12;
    const parts: string[] = [];
    if (yrs > 0) parts.push(`${yrs}y`);
    if (mos > 0) parts.push(`${mos}m`);
    return parts.join(' ') || '< 1m';
  }
}
