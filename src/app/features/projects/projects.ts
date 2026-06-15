import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './projects.html',
  styleUrl: './projects.scss'
})
export class ProjectsComponent {
  protected data = inject(PortfolioDataService);

  readonly projects    = this.data.filteredProjects;
  readonly categories  = this.data.projectCategories;
  readonly activeCategory = this.data.projectCategory;
  readonly searchQuery    = this.data.projectSearch;
  readonly expandedId     = signal<number | null>(null);

  onSearch(event: Event) {
    const val = (event.target as HTMLInputElement).value;
    this.data.setProjectSearch(val);
  }

  setCategory(cat: string) {
    this.data.setProjectCategory(cat);
  }

  toggleExpand(id: number) {
    this.expandedId.update(v => v === id ? null : id);
  }

  getStatusClass(status: string): string {
    const map: Record<string, string> = {
      'Completed': 'status-done',
      'In Progress': 'status-wip',
      'Archived': 'status-archived'
    };
    return map[status] || '';
  }
}
