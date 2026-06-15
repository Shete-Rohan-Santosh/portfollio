import { Component, inject, signal, AfterViewInit, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.html',
  styleUrl: './skills.scss'
})
export class SkillsComponent implements AfterViewInit {
  private data = inject(PortfolioDataService);
  private el   = inject(ElementRef);

  readonly skillCategories = this.data.skills;
  readonly activeCategory  = this.data.skillCategory;
  readonly filtered        = this.data.filteredSkills;
  readonly categoryNames   = this.data.skillCategoryNames;

  ngAfterViewInit() {
    this.observeProgressBars();
  }

  setCategory(cat: string) {
    this.data.setSkillCategory(cat);
    setTimeout(() => this.observeProgressBars(), 50);
  }

  getLevelColor(level: number): string {
    if (level >= 90) return '#22c55e';
    if (level >= 75) return '#6c63ff';
    if (level >= 60) return '#00d4ff';
    return '#ff6584';
  }

  private observeProgressBars() {
    const bars = this.el.nativeElement.querySelectorAll('.skill-progress-bar');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const bar = entry.target as HTMLElement;
          const target = bar.getAttribute('data-level') || '0';
          bar.style.width = target + '%';
          observer.unobserve(bar);
        }
      });
    }, { threshold: 0.1 });

    bars.forEach((bar: Element) => {
      (bar as HTMLElement).style.width = '0%';
      observer.observe(bar);
    });
  }
}
